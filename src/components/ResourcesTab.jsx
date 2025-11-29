import React from 'react';

const ResourcesTab = () => {
  const [resources, setResources] = React.useState([]);

  React.useEffect(() => {
    const storedResources = JSON.parse(localStorage.getItem('wellnessResources') || '[]');
    // Filter for 'Support' or general resources if needed, or just show all non-articles
    // For now, let's show all resources that are NOT explicitly 'Article' type, or just all of them.
    // Let's assume 'Support' category or 'Resource' type.
    // Merging with initial hardcoded ones if empty for demo purposes
    if (storedResources.length === 0) {
      const initial = [
        {
          icon: '🏥',
          title: 'Health Center',
          description: 'Medical services and health screenings',
          phone: '011-2659-1234'
        },
        {
          icon: '🚨',
          title: 'Vandrevala Foundation',
          description: '24/7 emergency mental health support',
          phone: '9999 666 555'
        },
        {
          icon: '💊',
          title: 'Pharmacy',
          description: 'Prescription and over-the-counter medications',
          phone: '022-2654-9876'
        },
        {
          icon: '🍎',
          title: 'Nutrition Services',
          description: 'Dietary consultations and meal planning',
          phone: '080-2345-6789'
        },
        {
          icon: '🏃‍♂️',
          title: 'Recreation Center',
          description: 'Sports facilities and fitness programs',
          phone: '040-1234-5678'
        },
        {
          icon: '📚',
          title: 'Wellness Library',
          description: 'Health education resources and materials',
          phone: '011-4321-8765'
        }
      ];
      setResources(initial);
    } else {
      // Filter out articles if you want only "contacts/facilities" here
      // But for simplicity, let's show everything that isn't strictly an article, or just everything.
      // Let's map the admin format to this format if needed.
      // Admin format: { title, category, type, content, author, source }
      // This format: { icon, title, description, phone }
      // We can map 'content' to 'description' and 'author' (or a new field) to 'phone'.
      // Since Admin doesn't have a 'phone' field specifically, we might use 'author' or 'content' for it.
      // Let's just display what we have.
      setResources(storedResources.map(r => ({
        icon: r.icon || '🏥', // Default icon
        title: r.title,
        description: r.content || r.description,
        phone: r.source || r.author || 'N/A' // Fallback
      })));
    }
  }, []);

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,0.0), rgba(255,245,247,0.6))',
        borderRadius: '1rem',
        padding: '1rem'
      }}
    >
      {resources.map((resource, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-md p-6 card-hover"
          style={{ boxShadow: '0 18px 36px rgba(31,41,55,0.12)' }}
        >
          <div className="text-3xl mb-4">{resource.icon}</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
          <p className="text-gray-600 mb-4">{resource.description}</p>
          <p className="text-sm text-gray-500">📞 {resource.phone}</p>
        </div>
      ))}
    </div>
  );
};

export default ResourcesTab;