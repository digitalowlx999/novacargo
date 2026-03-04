const { SiteSetting } = require('../models/all');

class SettingsService {
    async get(key, defaultValue = null) {
        const setting = await SiteSetting.findOne({ where: { key } });
        return setting ? setting.value : defaultValue;
    }

    async getAll() {
        const settings = await SiteSetting.findAll();
        return settings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});
    }

    async set(key, value, group = 'general') {
        const [setting, created] = await SiteSetting.findOrCreate({
            where: { key },
            defaults: { value, group }
        });

        if (!created) {
            setting.value = value;
            if (group) setting.group = group;
            await setting.save();
        }

        return setting;
    }
}

module.exports = new SettingsService();
