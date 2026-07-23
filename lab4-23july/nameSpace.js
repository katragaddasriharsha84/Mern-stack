"use strict";
var MathUtils;
(function (MathUtils) {
    function add(a, b) {
        return a + b;
    }
    MathUtils.add = add;
    function mul(a, b) {
        return a * b;
    }
    MathUtils.mul = mul;
    function divide(a, b) {
        if (b != 0)
            return a / b;
        else
            console.log("division not possible");
        return -1;
    }
    MathUtils.divide = divide;
})(MathUtils || (MathUtils = {}));
console.log(MathUtils.add(2, 3));
console.log(MathUtils.mul(2, 3));
console.log(MathUtils.divide(3, 1));
