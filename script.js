function firstWord(s) {
  s.trim();
  if(s.length===0) return "";
  const arr=s.trim().split(/\s+/);
	return arr[0];
}

// Do not change the code below

// const s = prompt("Enter String:");
// alert(firstWord(s));
