class Solution {
    /**
     * @param {string[]} words
     * @param {string} order
     * @return {boolean}
     */
    isAlienSorted(words, order) {

        const dict = new Map();
        [...order].forEach((letter, index) => {
            dict.set(letter, index);
        });

        const areOrdered = (w1, w2) => {
            for (let j = 0; j < Math.min(w1.length, w2.length); j++) {
                const w1Order = dict.get(w1[j]);
                const w2Order = dict.get(w2[j]);

                if (w1Order > w2Order) {
                    return false;
                } 
                if (w1Order < w2Order) {
                    return true;
                }
            }

            return w1.length <= w2.length;
        };

        for (let i = 1; i < words.length; i++) {
            const word1 = words[i - 1];
            const word2 = words[i];

            if (!areOrdered(word1, word2)) {
                return false;
            }
        }

        return true;

    }
}
