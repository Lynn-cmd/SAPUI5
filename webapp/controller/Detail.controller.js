sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/demo/walkthrough/model/formatter"
], function (Controller, JSONModel, formatter) {
    "use strict";

    return Controller.extend("sap.ui.demo.walkthrough.controller.Detail", {

        formatter: formatter,

        onInit: function () {
            // 页面上需要的辅助模型（货币单位等）
            this.getView().setModel(new JSONModel({
                currency: "EUR"
            }), "view");

            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("detail").attachMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            var oArgs = oEvent.getParameter("arguments");
            var sInvoiceId = oArgs && oArgs.invoiceId;

            if (sInvoiceId === undefined || sInvoiceId === null || sInvoiceId === "") {
                return;
            }

            // 把当前视图绑定到被点击的那一行数据
            this.getView().bindElement({
                path: "/Invoices/" + sInvoiceId,
                model: "invoice"
            });
        },

        onNavBack: function () {
            sap.ui.core.UIComponent.getRouterFor(this).navTo("overview");
        }

    });
});
