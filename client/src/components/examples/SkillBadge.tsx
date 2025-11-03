import SkillBadge from '../SkillBadge';

export default function SkillBadgeExample() {
  return (
    <div className="flex gap-2 flex-wrap p-4">
      <SkillBadge skill="JavaScript" />
      <SkillBadge skill="React" />
      <SkillBadge skill="Node.js" />
    </div>
  );
}
