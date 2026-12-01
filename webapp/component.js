sap.ui.define(
    [
        "sap/ui/core/UIComponent",
        "sap/ui/model/json/JSONModel",
        "sap/ui/model/resource/ResourceModel",
        "sap/ui/demo/walkthrough/controller/HelloDialog"
        
    ],
    function (UIComponent, JSONModel,
         ResourceModel , HelloDialog) {
        "use strict";

        return UIComponent.extend("sap.ui.demo.walkthrough.component", {
                metadata: {
                    manifest: "json"
                },
                init: function () {
                    // call the init function of the parent
                    UIComponent.prototype.init.apply(this, arguments);
                    // set data model
                    var oData = {
                        recipient: {
                            name: "UI5"
                        }
                    };
                    var oModel = new JSONModel(oData);
                    this.setModel(oModel);

                    //set dialog model
                    this._helloDialog 
                    = new HelloDialog(this.getRootControl());
                    
                    //create the views based on the url/hash
                    this.getRouter().initialize();
                },

                exit: function () {
                    this._helloDialog.destroy();
                    delete this._helloDialog;
                },

                openHelloDialog: function () {
                    this._helloDialog.open();
                }

            })
    })