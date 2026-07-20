const Notification = require('../models/Notification');

const createNotification = async ({ userId, title, message, type = 'system', relatedId }) => {
  return Notification.create({
    user: userId,
    title,
    message,
    type,
    relatedId,
  });
};

module.exports = { createNotification };
