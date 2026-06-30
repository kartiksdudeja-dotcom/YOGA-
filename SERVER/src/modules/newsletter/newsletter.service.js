import Newsletter from "./newsletter.model.js";

export const subscribe = async (data) => await Newsletter.create(data);

export const findByEmail = async (email) =>
  await Newsletter.findOne({ email, isDeleted: false });

export const resubscribe = async (email) =>
  await Newsletter.findOneAndUpdate(
    { email },
    { isSubscribed: true, subscribedAt: new Date(), unsubscribedAt: undefined },
    { new: true }
  );

export const getSubscribers = async () =>
  await Newsletter.find({ isDeleted: false }).sort({ createdAt: -1 });

export const getSubscribersPaginated = async (filter, skip, limit) =>
  await Newsletter.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit);

export const countSubscribers = async (filter) =>
  await Newsletter.countDocuments(filter);

export const unsubscribe = async (email) =>
  await Newsletter.findOneAndUpdate(
    { email },
    { isSubscribed: false, unsubscribedAt: new Date() },
    { new: true }
  );

export const deleteSubscriber = async (id) =>
  await Newsletter.findByIdAndDelete(id);
