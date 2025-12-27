const { countVowels } = require('../countVowels'); 
test("counts vowels in a simple word", () => {
  expect( countVowels("applesauce") ).toBe(5);
});

