export{}// to make this file a module and avoid global scope issues


//Concat the characters of two words alternately and store the remaining characters separately

let word1 = "example"
let word2 = "pronunciation"
let final = ''
let remaining =""

let minLength = Math.min(word1.length, word2.length)
for (let i = 0; i < word1.length; i++) {
    final = final + word1[i] + word2[i]
}

console.log(final)

if(word1.length>minLength)
    remaining = word1.slice(minLength)
else if(word2.length>minLength)
    remaining = word2.slice(minLength)

console.log(remaining)

// group array and find odd or even numbers

let array1 = [1,2,3,4,5,6,7,8,9,10]
let result: number[][] =[]
let even: number[]=[]
let odd: number[]=[]
for(let i=0; i<array1.length; i+=3){
    result.push(array1.slice(i, i+3)) // moves the loop forward by 3 each time
}
for(let i=0; i<array1.length; i++){
    if(array1[i] % 2 === 0){
        even.push(array1[i])
    } else {
        odd.push(array1[i])
    }
}

console.log(even)
console.log(odd)
console.log(result)

//group array elements

let arr = [10,20,30,40,50,60,70,80]
let result1: number[][] = []
for(let i=0; i<arr.length; i+=2){  // group array elements, because moves loop forward by 2 each time
    result1.push(arr.slice(i,i+2))
}

//find numbers divisible by 3
let arr1 = [10,20,30,40,50,60,70,80]
let result2: number[] =[]
for(let i=0; i<arr1.length; i++){
    if(arr1[i]%3 ===0){
        result2.push(arr1[i])
    }
}
console.log(result2)
    
// reverse with reverse method
let arr2 = [10,20,30,40,50]
let reversed: number[] = []
for(let i=arr2.length-1; i>=0; i--){
    console.log(arr2[i])
    reversed.push(arr2[i])
}
console.log(reversed)

// find duplicate elements in an array
let arr3 = [1,2,3,2,4,5,3,6,1]

let result3 = arr3.filter((value,index) => arr3.indexOf(value) !== index)
console.log(result3)

// second largest element in an array
let arr4 = [10,40,20,80,50,70]
let largest = -Infinity
let secondLargest = -Infinity
for(let i =0; i<arr4.length; i++){
    if(arr4[i]>largest){
        secondLargest = largest
        largest = arr4[i]
    }
    if(arr4[i]>secondLargest && arr4[i]<largest){
        secondLargest = arr4[i]
    }
}
console.log("Second Largest:", secondLargest)

let arr5 = [0,1,0,3,12,0,5]
let nonzeros =[]
let zeros = []
for(let i=0; i<arr5.length; i++){
    if(arr5[i]===0){
        zeros.push(arr5[i])
    } else {
        nonzeros.push(arr5[i])
    }
}
console.log(nonzeros.concat(zeros))

//count the occurrences of each number in an array
let arr6 = [1,2,2,3,3,3,4,4,4,4]
let result4 = arr6.reduce((acc,n) => {
    acc[n] = (acc[n] || 0) +1
    return acc
},{})
console.log(result4)

// reverse a string using a loop
let str = "playwright"
let char = str.split('')
let reverserdword : string[] = []
for(let i=char.length-1; i>=0; i--){
    reverserdword.push(char[i])
}
console.log(reverserdword.join(''))

// find unique letters in a string
let str1 = "programming"
let  uniqueLetters = [...new Set(str1)].join('')
console.log(uniqueLetters)

// count vowels and consonants in a string
let str3 = "automation"
let vowelsss = "aeiou"
let vowels = []
let Consonants = []
let result5 = str3.split('').filter(char => vowelsss.includes(char)?vowels.push(char):Consonants.push(char))
console.log("vowels:", vowels.length)
console.log("Consonants:", Consonants.length)

//
let word3 = "hello"
let word4 = "world"
let combine =""
for(let i=0; i<word3.length; i++){
    combine = combine + word3[i] + word4[i]
}
console.log(combine)

// missing numbers in an array
let arr7 = [1,2,3,5,6,8,9]
let missing : number[] =[]
for(let i=1; i<=9; i++){
    if(!arr7.includes(i))
        missing.push(i)
}
console.log(missing)

// find common elements in two arrays
let arr8 : number[] = [1,2,3,4,5]
let arr9 : number[] = [3,4,5,6,7]
let common: number[] = arr8.filter(char => arr9.includes(char))
console.log(common)


// find pairs of numbers in an array that sum to 10
let ar = [2,3,4,6,7,8]
let result6: number[][] =[]
for(let i=0; i<ar.length; i++){
    for(let j=i+1; j<=ar.length-1; j++){
        if(ar[i] + ar[j] === 10){
            result6.push([ar[i], ar[j]])
        }
    }
}
console.log(result6)

// alternate characters from two strings
let word10 = "Typescript"
let word20 = "Automationtesting"
let result10= ''
for(let i=0; i<word10.length; i++){
  result10 = result10 + word10[i] + word20[i]
}

console.log(result10)


let sample = [4,12,16,24]
let largest1 = -Infinity
let secondlargest1 = -Infinity

for(let i=0; i<sample.length; i++){
    if(sample[i]>largest1){
        secondlargest1 = largest1
        largest1 = sample[i]
    } if(sample[i]>secondlargest1 && sample[i]<largest1){
        secondlargest1 = sample[i]
    }
}
console.log(largest1)
console.log(secondlargest1)

//non- repeating and repeating characters in a string
let str2 = "swiss"
let repeatingchanracter:string[] = []
let  Nonrepeating = str2.split('').filter(char => str2.indexOf(char)=== str2.lastIndexOf(char))
console.log(Nonrepeating)

for(let i=0; i<str2.length; i++){
    let count = 0
    for(let j=0; j<str2.length; j++){
        if(str2[i] === str2[j]) {                 //Loop	Responsibility
            // Outer loop (i)	Selects a character
            // Inner loop (j)	Checks that character against all characters
            count++
        }
    }
    if(count>1&& !repeatingchanracter.includes(str2[i])){   
        repeatingchanracter.push(str2[i])
    }
}
console.log(repeatingchanracter)