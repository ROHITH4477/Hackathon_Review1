import React from 'react';

const PsychologyArticles = ({ currentFilter }) => {
  const [articles, setArticles] = React.useState([]);

  React.useEffect(() => {
    const storedResources = JSON.parse(localStorage.getItem('wellnessResources') || '[]');

    // If no stored resources, use default hardcoded ones
    if (storedResources.length === 0) {
      setArticles([
        // Anxiety
        {
          id: 1,
          title: "Understanding Anxiety Disorders",
          author: "NIMHANS (National Institute of Mental Health and Neuro Sciences)",
          category: "anxiety",
          summary: "Comprehensive guide on anxiety disorders, symptoms, and treatments in the Indian context.",
          source: "https://nimhans.ac.in/anxiety-disorders/"
        },
        {
          id: 2,
          title: "Managing Anxiety",
          author: "Fortis Mental Health",
          category: "anxiety",
          summary: "Expert advice on managing anxiety symptoms and seeking help.",
          source: "https://www.fortishealthcare.com/india/mental-health-helpline"
        },
        // Depression
        {
          id: 3,
          title: "Depression: Let's Talk",
          author: "World Health Organization (India)",
          category: "depression",
          summary: "Overview of depression and support systems available in India.",
          source: "https://www.who.int/india/health-topics/depression"
        },
        {
          id: 4,
          title: "Overcoming Depression",
          author: "Tata Health",
          category: "depression",
          summary: "Practical steps and medical advice for dealing with depression.",
          source: "https://www.tatahealth.com/article/depression"
        },
        // Stress
        {
          id: 5,
          title: "Stress Management Techniques",
          author: "Art of Living",
          category: "stress",
          summary: "Holistic approaches to managing stress through yoga and meditation.",
          source: "https://www.artofliving.org/in-en/stress-management"
        },
        {
          id: 6,
          title: "Workplace Stress",
          author: "Manastha",
          category: "stress",
          summary: "Dealing with professional stress and maintaining work-life balance.",
          source: "https://www.manastha.com/blogs/"
        },
        // Sleep
        {
          id: 7,
          title: "Sleep Hygiene",
          author: "Apollo Hospitals",
          category: "sleep",
          summary: "Tips for better sleep and understanding sleep disorders.",
          source: "https://www.apollohospitals.com/patient-care/health-and-lifestyle/sleep-disorders/"
        },
        // Relationships / Self-esteem / Academic pressure
        {
          id: 8,
          title: "Building Self-Confidence",
          author: "YourDOST",
          category: "self_esteem",
          summary: "Expert guidance on building self-esteem and confidence.",
          source: "https://yourdost.com/blog/"
        },
        {
          id: 9,
          title: "Healthy Relationships",
          author: "iCall Helpline",
          category: "relationships",
          summary: "Navigating relationships and setting healthy boundaries.",
          source: "https://icallhelpline.org/"
        },
        {
          id: 10,
          title: "Exam Stress Management",
          author: "Pariksha Pe Charcha (Govt of India)",
          category: "academic",
          summary: "Prime Minister's initiative to help students cope with exam stress.",
          source: "https://innovateindia.mygov.in/ppc-2024/"
        }
      ]);
    } else {
      // Filter for resources that are likely articles (or just map all of them)
      // Admin format: { title, category, type, content, author, source }
      // We map 'content' to 'summary'
      const mappedArticles = storedResources.map(r => ({
        id: r.id,
        title: r.title,
        author: r.author || 'WellnessHub',
        category: r.category.toLowerCase().replace(' ', '_'), // Normalize category if needed
        summary: r.content,
        source: r.source
      }));
      setArticles(mappedArticles);
    }
  }, []);

  const filteredArticles = currentFilter === 'all' ? articles : articles.filter(article => article.category === currentFilter);

  return (
    <div className="mb-8" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0), rgba(239,246,255,0.7))', borderRadius: '1rem', padding: '1rem' }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredArticles.map(article => (
          <div key={article.id} className="bg-white rounded-lg shadow-md p-6 card-hover" style={{ boxShadow: '0 18px 36px rgba(99,102,241,0.18)' }}>
            <h4 className="text-lg font-semibold text-gray-900 mb-1">{article.title}</h4>
            <p className="text-indigo-600 text-sm font-medium mb-2">{article.author}</p>
            <p className="text-gray-600 text-sm mb-3">{article.summary}</p>
            {article.source && (
              <a
                href={article.source}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ display: 'inline-block' }}
              >
                Read Source ↗
              </a>
            )}
          </div>
        ))}
      </div>
      <div className="text-xs text-gray-500 mt-4 text-center">
        Educational resources only. Not a substitute for professional care. For emergencies, call 112 or Vandrevala Foundation: 9999 666 555.
      </div>
    </div>
  );
};

export default PsychologyArticles;