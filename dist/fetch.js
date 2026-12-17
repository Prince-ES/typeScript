import axios from 'axios';
const fetchData = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        if (!response.ok) {
            throw new Error(`https error ${response.status}`);
        }
        const data = await response.json();
    }
    catch (error) {
    }
};
//# sourceMappingURL=fetch.js.map