import { Request, Response, NextFunction } from 'express';
import { storeDataService, StoreSettings } from '../../shared/storeData.service';
import { sendSuccess } from '../../shared/responses';

export class SettingController {
  async getSettings(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      sendSuccess(res, storeDataService.settings, 'Store settings retrieved');
    } catch (err) {
      next(err);
    }
  }

  async updateSettings(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const updated: StoreSettings = {
        ...storeDataService.settings,
        ...req.body,
        cityDeliveryFees: {
          ...storeDataService.settings.cityDeliveryFees,
          ...(req.body.cityDeliveryFees || {}),
        },
        paymentMethods: {
          ...storeDataService.settings.paymentMethods,
          ...(req.body.paymentMethods || {}),
        },
        homepageBanner: {
          ...storeDataService.settings.homepageBanner,
          ...(req.body.homepageBanner || {}),
        },
      };

      storeDataService.settings = updated;
      sendSuccess(res, updated, 'Store settings updated successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const settingController = new SettingController();
