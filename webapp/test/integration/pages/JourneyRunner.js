sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"grocerylistrepkk/test/integration/pages/GroceryList",
	"grocerylistrepkk/test/integration/pages/GroceryObjectPage"
], function (JourneyRunner, GroceryList, GroceryObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('grocerylistrepkk') + '/test/flp.html#app-preview',
        pages: {
			onTheGroceryList: GroceryList,
			onTheGroceryObjectPage: GroceryObjectPage
        },
        async: true
    });

    return runner;
});

