-- RLS Policies

-- Profiles: users can read their own profile, admins can read all
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all profiles" ON profiles
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'admin')
  );

-- Students: admins and teachers can view, students view own
CREATE POLICY "Students view own" ON students
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Staff can view students" ON students
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('admin', 'teacher'))
  );

-- Teachers: admins can manage, teachers view own
CREATE POLICY "Teachers view own" ON teachers
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins manage teachers" ON teachers
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'admin')
  );

-- Classes: everyone can read
CREATE POLICY "Classes readable by all authenticated" ON classes
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admins manage classes" ON classes
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'admin')
  );

-- Public access for landing page data
CREATE POLICY "Public can view published content" ON news
  FOR SELECT USING (is_published = true);

CREATE POLICY "Public can view events" ON events
  FOR SELECT USING (is_public = true);

CREATE POLICY "Public can view published testimonials" ON testimonials
  FOR SELECT USING (is_published = true);

CREATE POLICY "Public can view gallery" ON gallery
  FOR SELECT USING (true);

CREATE POLICY "Public can view notice board" ON notice_board
  FOR SELECT USING (is_published = true AND (expires_at IS NULL OR expires_at > NOW()));
