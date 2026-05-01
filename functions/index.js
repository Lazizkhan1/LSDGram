const {onDocumentCreated} = require("firebase-functions/v2/firestore");
const admin = require("firebase-admin");

admin.initializeApp();

// 1. Someone writes in chat while user not in chat
exports.onMessageSent = onDocumentCreated("chats/{chatId}/messages/{messageId}", async (event) => {
  const messageData = event.data.data();
  const chatId = event.params.chatId;

  // Assume messageData contains senderUid and text
  const senderId = messageData.senderUid;
  const content = messageData.content || "Sent you a message";

  // Get the chat doc to find users
  const chatDoc = await admin.firestore().collection("chats").doc(chatId).get();
  if (!chatDoc.exists) return;

  const users = chatDoc.data().users;
  // Send notification to everyone except the sender
  const recipients = users.filter((uid) => uid !== senderId);

  const senderDoc = await admin.firestore().collection("users").doc(senderId).get();
  let senderName = "Someone";
  if (senderDoc.exists) {
    senderName = senderDoc.data().username || "Someone";
  }

  for (const uid of recipients) {
    const userDoc = await admin.firestore().collection("users").doc(uid).get();
    const token = userDoc.data().fcmToken;

    // Check if user is offline or not in app. The app tracks isOnline.
    // Even if isOnline is true, they might not be in the chat screen.
    // The client will handle foreground notification suppression if they are in chat.
    if (token) {
      const payload = {
        notification: {
          title: `New message from ${senderName}`,
          body: content,
        },
        data: {
          chatId: chatId,
          type: "chat",
        },
        token: token,
      };

      try {
        await admin.messaging().send(payload);
      } catch (e) {
        console.error("Error sending message notification:", e);
      }
    }
  }
});

// 2. Someone follows the user while user not in the app
exports.onUserFollowed = onDocumentCreated("users/{userId}/followers/{followerId}", async (event) => {
  const userId = event.params.userId;
  const followerId = event.params.followerId;

  const userDoc = await admin.firestore().collection("users").doc(userId).get();
  const token = userDoc.data().fcmToken;

  if (token) {
    const followerDoc = await admin.firestore().collection("users").doc(followerId).get();
    const followerName = followerDoc.data().username || "Someone";

    const payload = {
      notification: {
        title: "New Follower",
        body: `${followerName} started following you.`,
      },
      data: {
        userId: followerId,
        type: "follow",
      },
      token: token,
    };

    try {
      await admin.messaging().send(payload);
    } catch (e) {
      console.error("Error sending follow notification:", e);
    }
  }
});

// 3. Someone likes the post while user not in the app
exports.onPostLiked = onDocumentCreated("posts/{postId}/likes/{likeId}", async (event) => {
  const postId = event.params.postId;
  const likeId = event.params.likeId; // This is usually the userId who liked

  const postDoc = await admin.firestore().collection("posts").doc(postId).get();
  if (!postDoc.exists) return;

  const postOwnerId = postDoc.data().ownerId;
  
  // Don't notify if the user liked their own post
  if (postOwnerId === likeId) return;

  const ownerDoc = await admin.firestore().collection("users").doc(postOwnerId).get();
  const token = ownerDoc.data().fcmToken;

  if (token) {
    const likerDoc = await admin.firestore().collection("users").doc(likeId).get();
    const likerName = likerDoc.data().username || "Someone";

    const payload = {
      notification: {
        title: "New Like",
        body: `${likerName} liked your post.`,
      },
      data: {
        postId: postId,
        type: "like",
      },
      token: token,
    };

    try {
      await admin.messaging().send(payload);
    } catch (e) {
      console.error("Error sending like notification:", e);
    }
  }
});
