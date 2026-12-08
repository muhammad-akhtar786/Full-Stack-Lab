// 40 sample courses (5 categories x 8 topics). Generated with simple formulas so the data is the same every time.
const topicsByCategory = {
  Web: ['HTML and CSS', 'JavaScript', 'React', 'Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Next.js'],
  Data: ['Python', 'Pandas', 'SQL Analytics', 'Machine Learning', 'Deep Learning', 'Statistics', 'Data Visualization', 'Spark'],
  Mobile: ['Android Basics', 'Kotlin', 'Flutter', 'React Native', 'Swift', 'Mobile UI Design', 'App Testing', 'Firebase'],
  Security: ['Network Security', 'Web Security', 'Cryptography', 'Ethical Hacking', 'Secure Coding', 'Linux Security', 'Forensics', 'Cloud Security'],
  Cloud: ['Docker', 'Kubernetes', 'AWS Basics', 'Azure Basics', 'CI/CD', 'Linux Admin', 'Terraform', 'Monitoring'],
};

const levels = ['Beginner', 'Intermediate', 'Advanced'];

export const categories = Object.keys(topicsByCategory);

export const courses = categories.flatMap((category, categoryIndex) =>
  topicsByCategory[category].map((topic, topicIndex) => {
    const id = categoryIndex * 8 + topicIndex + 1;
    return {
      id,
      title: topic,
      category,
      level: levels[id % 3],
      price: 19 + ((id * 37) % 80), // 19 to 98
      rating: 3.5 + ((id * 7) % 15) / 10, // 3.5 to 4.9
      hours: 4 + ((id * 5) % 30), // 4 to 33
      students: 200 + ((id * 977) % 9000),
    };
  }),
);
