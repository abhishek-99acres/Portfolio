const EXPERIENCE_START_DATE = new Date('2024-01-01');

const getTotalExperience = () => {
    const start = EXPERIENCE_START_DATE;
    const now = new Date();

    const months =
        (now.getFullYear() - start.getFullYear()) * 12 +
        (now.getMonth() - start.getMonth());

    const years = (months / 12).toFixed(1);
    return years;
};

export default getTotalExperience