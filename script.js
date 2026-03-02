// console.log("arsenal");

// let bestNameInTheWorld = "Adetola"
// // let bestNameInTheWorld = "Ogunmola"
// console.log(bestNameInTheWorld);
// console.log('2'-'9');
const areaOfTriangle = () => {
    let base = Number(baseOfTriangle.value);
        let height = Number(heightOfTriangle.value);
    if (base==""||height==""){
        show1.style.display = 'block';
         show.style.display = 'none';

    }else{
        let areaOfTriangle = 0.5  * base * height; 
        show.innerHTML = (`The Area Of Triangle is  ${areaOfTriangle}cm²`);
        show1.style.display = 'none';
        show.style.display = 'block';
    }
}

const areaOfSquare = () => {
    let length = Number(lengthOfSquare.value);
    if (length==""){
        show2.style.display = 'block'
        show3.style.display = 'none'
    }else{
        const areaOfSquare = (4*length)
        show3.innerHTML = (`The Area of Square is ${areaOfSquare}cm²`)
        show3.style.display = "block"
        show2.style.display = 'none'
    }
}

const areaOfCircle = () => {
    const pi = 22/7
    let radius = Number(radiusOfCircle.value);
    if (radius==""){
        show4.style.display = 'block'
        show5.style.display = 'none'
    }else{
        const areaOfCircle = pi*(radius**2)
        let circleSolution = areaOfCircle.toFixed(2)
        show5.innerHTML = (`The Area of Square is ${circleSolution}cm²`)
        show5.style.display = "block"
        show4.style.display = 'none'
    }
}

const areaOfRhombus = () => {
    let secondBase = Number(baseOfRhombus.value);
        let secondHeight = Number(heightOfRhombus.value);
    if (secondBase==""||secondHeight==""){
        show6.style.display = 'block';
         show7.style.display = 'none';
    }else{
        let areaOfRhombus = secondBase * secondHeight; 
        show7.innerHTML = (`The Area of Rhombus is  ${areaOfRhombus}cm²`);
        show6.style.display = 'none';
        show7.style.display = 'block';
    }
}

const areaOfTrapezium = () => {
    let diagonal1 = Number(firstDiagonal.value);
        let diagonal2 = Number(secondDiagonal.value);
        let diagonal3 = Number(heightOfTrapezium.value);
    if (diagonal1==""||diagonal2==""|| diagonal3==""){
        show8.style.display = 'block';
         show9.style.display = 'none';
    }else{
        let areaOfTrapezium = 0.5*(diagonal1+diagonal2) * diagonal3; 
        show9.innerHTML = (`The Area of Trapezium is  ${areaOfTrapezium}cm²`);
        show8.style.display = 'none';
        show9.style.display = 'block';
    }
}

const areaOfParallelogram = () => {
    let thirdBase = Number(baseOfParallelogram.value);
        let thirdHeight = Number(heightOfParallelogram.value);
    if (thirdBase==""||thirdHeight==""){
        show10.style.display = 'block';
         show11.style.display = 'none';

    }else{
        let areaOfParallelogram = thirdBase * thirdHeight; 
        show11.innerHTML = (`The Area of Parallelogram is  ${areaOfParallelogram}cm²`);
        show10.style.display = 'none';
        show11.style.display = 'block';
    }
}

const bmi = () => {
    let weightBmi = Number(weightOfBmi.value);
        let heightBmi = Number(heightOfBmi.value);
    if (weightBmi==""||heightBmi==""){
        show12.style.display = 'block';
         show13.style.display = 'none';
    }else{
        let bmi = weightBmi/(heightBmi**2); 
        let bmiSolution = bmi.toFixed(2)
        show13.innerHTML = (`Your BMI is  ${bmiSolution}`);
        show12.style.display = 'none';
        show13.style.display = 'block';
    }
}
