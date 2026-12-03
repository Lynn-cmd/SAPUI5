sap.ui.define([
	"sap/ui/core/Control",
	"sap/m/RatingIndicator",
	"sap/m/Label",
	"sap/m/Button"

], function (Control, RatingIndicator, Label, Button) {
	"use strict";
	return Control.extend("sap.ui.demo.walkthrough.control.ProductRating", {
		metadata : {
			properties : {
				value: 	{type : "float", defaultValue : 0},
				submitted : {type : "boolean", defaultValue : false}
			},
			aggregations : {
				_rating : {type : "sap.m.RatingIndicator", multiple: false, visibility : "hidden"},
				_label : {type : "sap.m.Label", multiple: false, visibility : "hidden"},
				_button : {type : "sap.m.Button", multiple: false, visibility : "hidden"}
			},
			events : {
				change : {
					parameters : {
						value : {type : "int"}
					}
				}
			}
		},
		init : function () {
			this.setAggregation("_rating", new RatingIndicator({
				value: this.getValue(),
				iconSize: "2rem",
				visualMode: "Half",
				liveChange: this._onRate.bind(this),
				change: this._onRatingChange.bind(this)
			}));
			var oLabel = new Label({
				text: "{i18n>productRatingLabelInitial}"
			});
			oLabel.addStyleClass("sapUiTinyMargin");
			this.setAggregation("_label", oLabel);
			this.setAggregation("_button", new Button({
				text: "{i18n>productRatingButton}",
				press: this._onSubmit.bind(this)
			}));
		},

		setValue: function (iValue) {
			this.setProperty("value", iValue, true);
			this.getAggregation("_rating").setValue(iValue);
		},

		// Restore the rating state of the currently displayed invoice.
		setState: function (fValue, bSubmitted) {
			var oLabel = this.getAggregation("_label");
			var oBundle = this.getModel("i18n").getResourceBundle();

			this.setValue(fValue || 0);
			this.setProperty("submitted", !!bSubmitted, true);
			this.getAggregation("_rating").setEnabled(!bSubmitted);
			this.getAggregation("_button").setEnabled(!bSubmitted);

			if (bSubmitted) {
				oLabel.setText(oBundle.getText("productRatingLabelFinal"));
				oLabel.setDesign("Bold");
			} else if (this.getValue() > 0) {
				oLabel.setText(oBundle.getText("productRatingLabelIndicator", [this.getValue(), this.getAggregation("_rating").getMaxValue()]));
				oLabel.setDesign("Bold");
			} else {
				oLabel.setText(oBundle.getText("productRatingLabelInitial"));
				oLabel.setDesign("Standard");
			}
		},

		_onRate : function (oEvent) {
			var oRessourceBundle = this.getModel("i18n").getResourceBundle();
			var fValue = oEvent.getParameter("value");

			// liveChange fires while pressing/moving, before the value is committed.
			// Only preview the label here; writing the value here makes RatingIndicator
			// treat the following touchend as selecting the same star again and reset to 0.
			this.getAggregation("_label").setText(oRessourceBundle.getText("productRatingLabelIndicator", [fValue, oEvent.getSource().getMaxValue()]));
			this.getAggregation("_label").setDesign("Bold");
		},

		_onRatingChange : function (oEvent) {
			// Commit the final value only after the user releases the star.
			this.setValue(oEvent.getParameter("value"));
		},

		_onSubmit : function (oEvent) {
			this.setState(this.getValue(), true);
			this.fireEvent("change", {
				value: this.getValue()
			});
		},
		renderer : {
			apiVersion: 2,
			render: function (oRM, oControl) {
				oRM.openStart("div", oControl);
				oRM.class("myAppDemoWTProductRating");
				oRM.openEnd();
				oRM.renderControl(oControl.getAggregation("_rating"));
				oRM.renderControl(oControl.getAggregation("_label"));
				oRM.renderControl(oControl.getAggregation("_button"));
				oRM.close("div");
			}
		}
	});
});