import Contact from "./contact.model.js";

export const createContact = async (data) => await Contact.create(data);

export const getContacts = async () =>
  await Contact.find({ isDeleted: false }).sort({ createdAt: -1 });

export const getContactsPaginated = async (filter, skip, limit) =>
  await Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit);

export const countContacts = async (filter) =>
  await Contact.countDocuments(filter);

export const getContactById = async (id) => await Contact.findById(id);

export const updateContact = async (id, data) =>
  await Contact.findByIdAndUpdate(id, data, { new: true });

export const deleteContact = async (id) => await Contact.findByIdAndDelete(id);
