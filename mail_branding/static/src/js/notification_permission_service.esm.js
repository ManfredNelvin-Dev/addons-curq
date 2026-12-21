import {_t} from "@web/core/l10n/translation";
import {notificationPermissionService} from "@mail/core/common/notification_permission_service";
import {patch} from "@web/core/utils/patch";

patch(notificationPermissionService, {
    async start(env, services) {
        const notification = services.notification;
        const brandedNotification = {
            ...notification,
            add(message, options) {
                let brandedMessage = message;
                if (options?.type === "success") {
                    brandedMessage = _t("CURQ will send notifications on this device!");
                } else if (options?.type === "warning") {
                    brandedMessage = _t(
                        "CURQ will not send notifications on this device."
                    );
                }
                return notification.add(brandedMessage, options);
            },
        };
        return super.start(env, {...services, notification: brandedNotification});
    },
});
