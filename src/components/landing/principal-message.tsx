export function PrincipalMessage() {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500"
              alt="Principal"
              className="rounded-xl w-full h-96 object-cover shadow-lg"
            />
            <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-xl shadow-lg">
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm">Years Leading</div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Principal&apos;s Welcome
            </h2>
            <p className="text-blue-600 font-medium mb-6">Dr. Adewale Ogunlade</p>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Welcome to DevI Software Academy, a place where dreams take flight and
                potentials are unleashed. As principal, I am proud to lead a community
                of dedicated educators, motivated students, and supportive parents.
              </p>
              <p>
                Our commitment to excellence is unwavering. We provide a nurturing
                environment that encourages intellectual curiosity, creativity, and
                moral integrity. Every child who walks through our gates is valued,
                challenged, and supported to achieve their very best.
              </p>
              <p>
                I invite you to explore our website and discover what makes DevI
                Software Academy the premier choice for your child&apos;s education.
                Together, we will build a brighter future.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
