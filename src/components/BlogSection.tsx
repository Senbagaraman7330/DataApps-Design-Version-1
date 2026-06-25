import { ArrowUpRight } from 'lucide-react';

export default function BlogSection() {
  const blogs = [
    {
      id: 1,
      title: 'Digital Transformation Isn’t Technical—It’s Human',
      description: 'Successful digital transformation projects prioritize users over codebases. We outline strategies to improve stakeholder alignment, design with empathy, and launch technology that teams actually love using.',
      image: 'https://www.gjglobalsoft.com/assets/img/blog/recent-post-1-1.jpg',
      link: 'https://www.gjglobalsoft.com/blogs/pioneering-technology-to-elevate-your-brand'
    },
    {
      id: 2,
      title: 'From Code to Experience: Why Understanding Users Is Critical in IT Projects',
      description: 'In software development, success is not just about writing clean code; it is about creating meaningful experiences for the end users.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
      link: 'https://www.gjglobalsoft.com/blogs/building-innovative-solutions-for-a-connected-world'
    },
    {
      id: 3,
      title: 'Empathy Needed in Design Research - Part 1: The Empathy Divide',
      description: 'Why design teams must cross the divide to understand real users needs and build user interfaces with high accessibility and usability.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      link: 'https://www.gjglobalsoft.com/blogs/revamping-legacy-systems-with-modern-ux'
    },
    {
      id: 4,
      title: 'How AI-Powered Assignment Assessment Is Transforming School Management',
      description: 'Discover how machine learning tools are reshaping grading workflows, delivering faster feedback, and unlocking rich learning analytics.',
      image: 'https://i.pinimg.com/736x/d8/4e/81/d84e81a0e2808ca61cec459de354b1d3.jpg',
      link: 'https://www.gjglobalsoft.com/blogs/how-ai-powered-assignment-assessment-is-transforming-school-management'
    }
  ];

  return (
    <section id="blog" className="bg-white text-brand-dark py-24 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs md:text-sm font-bold tracking-widest text-brand-blue uppercase mb-3 block">
              Blog and Article
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-dark">
              Latest Blog & Articles From Data Apps
            </h2>
          </div>
          <div>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-bold rounded-full transition-colors duration-300"
            >
              See More Articles
            </a>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              onClick={() => window.open(blog.link, '_blank')}
              className="group cursor-pointer flex flex-col justify-between bg-[#f4f6f8] rounded-2xl overflow-hidden border border-gray-150 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-lg sm:text-xl text-brand-dark mb-3 group-hover:text-brand-blue transition-colors duration-200 line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                    {blog.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue uppercase tracking-wider group-hover:underline">
                  Read More
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
