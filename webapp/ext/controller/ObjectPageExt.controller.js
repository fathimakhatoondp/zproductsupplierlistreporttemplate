sap.ui.define([
    "sap/ui/core/mvc/ControllerExtension"
], function (ControllerExtension) {
    "use strict";

    return ControllerExtension.extend("com.dp.zproductsupplierlistreporttemplate.ext.controller.ObjectPageExt", {

        override: {
            onAfterSave: function () {
                // Force refresh of binding because the service sends 204 No Content
                const oModel = this.base.getModel();
                oModel.refresh(true);  // ← this stops endless busy
                console.log("save triggered");
            }
        }
    });
});
