import fs from 'fs';
const files = [
  'src/pages/DailyPage.tsx',
  'src/pages/ChapterPage.tsx',
  'src/components/PageHeader.tsx',
  'src/pages/InterviewsPage.tsx',
  'src/pages/LibraryPage.tsx',
  'src/pages/ProfilePage.tsx',
  'src/pages/QuestionPage.tsx',
  'src/pages/TipsPage.tsx',
  'src/pages/WrongBookPage.tsx',
  'src/pages/FavoritesPage.tsx',
  'src/pages/ReviewHubPage.tsx',
];
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const c = fs.readFileSync(f, 'utf8');
  const patched = c.replace(/<button(?![^>]*type=)/g, '<button type="button"');
  if (patched !== c) {
    fs.writeFileSync(f, patched);
    console.log('patched:', f);
  }
}
