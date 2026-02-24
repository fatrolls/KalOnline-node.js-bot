module.exports = class Utils {

    static DistanceBetween3D(object1, object2) {
        return Math.hypot(Utils.DifferenceX(object1, object2), Utils.DifferenceY(object1, object2), Utils.DifferenceZ(object1, object2))
    }
    
    static DistanceBetween2D(object1, object2) {
    	return Math.hypot(Utils.DifferenceX(object1, object2), Utils.DifferenceY(object1, object2))
    }

    static DistanceBetweenX(object1, object2) {
        return Math.abs(Utils.DifferenceX(object1, object2))
    }

    static DistanceBetweenY(object1, object2) {
        return Math.abs(Utils.DifferenceY(object1, object2))
    }

    static DistanceBetweenZ(object1, object2) {
        return Math.abs(Utils.DifferenceZ(object1, object2))
    }

    static DifferenceX(object1, object2) {
        return object1.X.value - object2.X.value
    }

    static DifferenceY(object1, object2) {
        return object1.Y.value - object2.Y.value
    }
    
    static DifferenceZ(object1, object2) {
        return object1.Z.value - object2.Z.value
    }
}