import Banner from "./banner.model.js";

export const createBanner = async (data) => await Banner.create(data);

export const getBanners = async (position) => {
  const filter = { isDeleted: false, isActive: true };
  if (position) filter.position = position;
  // Only return banners within active date range (or with no date range set)
  const now = new Date();
  filter.$or = [
    { startDate: { $exists: false }, endDate: { $exists: false } },
    { startDate: { $lte: now }, endDate: { $gte: now } },
    { startDate: { $lte: now }, endDate: { $exists: false } },
    { startDate: { $exists: false }, endDate: { $gte: now } },
  ];
  return await Banner.find(filter).sort({ displayOrder: 1 });
};

export const getAllBanners = async () =>
  await Banner.find({ isDeleted: false }).sort({ position: 1, displayOrder: 1 });

export const getBannerById = async (id) => await Banner.findById(id);

export const updateBanner = async (id, data) =>
  await Banner.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const deleteBanner = async (id) =>
  await Banner.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
