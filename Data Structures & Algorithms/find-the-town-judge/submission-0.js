class Solution {
    /**
     * @param {number} n
     * @param {number[][]} trust
     * @return {number}
     */
    findJudge(n, trust) {

        const allFolksTrustingTheGuy = new Map();
        const allFolksTheGuyTrusts = new Map();
        for (const [a, b] of trust) {
            const peopleTrustingB = allFolksTrustingTheGuy.get(b) ?? 0;
            // peopleTrustingB.add(a);
            allFolksTrustingTheGuy.set(b, peopleTrustingB + 1);

            const peopleTrustedByA = allFolksTheGuyTrusts.get(a) ?? 0;
            allFolksTheGuyTrusts.set(a, peopleTrustedByA + 1);
        }

        let candidate = -1;
        for (const [guy, folksTrustingHim] of allFolksTrustingTheGuy.entries()) {
            if (folksTrustingHim === n - 1 && allFolksTheGuyTrusts.get(guy) == null) {
                if (candidate === -1) {
                    candidate = guy;
                } else {
                    return -1;
                }
            } 


        }

    
        return candidate;

    }
}
