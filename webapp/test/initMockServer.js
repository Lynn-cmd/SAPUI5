sap.ui.define([ 

    "../localService/mockserver"
], function(mockserver) {
	"use strict";

    // initialize the mock server
    mockserver.init();

    //initiate the embedded component on the HTML page

    sap.ui.require(["sap/ui/core/ComponentSupport"])
	//return mockserver.extend("sap.ui.demo.walkthrough.test.initMockServer", {
	//});
})