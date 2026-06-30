import Settings from "./settings.model.js";

// Always return the single settings document (or create defaults)
export const getSettings = async () => {
  let settings = await Settings.findOne();
  if (!settings) {
    settings = await Settings.create({
      siteName: "Trikaya Yoga",
      siteTagline: "Heal Through Yoga",
    });
  }
  return settings;
};

export const updateSettings = async (data) => {
  let settings = await Settings.findOne();
  if (!settings) {
    return await Settings.create(data);
  }
  return await Settings.findByIdAndUpdate(settings._id, data, {
    new: true,
    runValidators: true,
  });
};
