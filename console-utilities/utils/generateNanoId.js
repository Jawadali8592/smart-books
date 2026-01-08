import { customAlphabet } from 'nanoid';


function getId() {
    const alphabet = '1234567890abcdef';
    const customNanoid = customAlphabet(alphabet, 30); // 8-character ID with custom alphabet
    const id = customNanoid();
    return id;
}

export default getId;
