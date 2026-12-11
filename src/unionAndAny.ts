//Union types:-(we can create own data types or pre-specify values that can be assigned.)

let subs: string | number = Math.random() > 0.5 ? 30 : 'lol';
//any other type than string and number will give error.

let dinner: 'water' | 'juice' | 'coldDrink';
dinner = 'water';//any other value than the above three wil give error.

//any types:-

let water;//this has any type. meaning any type can be assigned to it.
water = true;
water = 'cold';
water = 15;
