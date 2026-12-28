import pythonIcon from 'devicon/icons/python/python-original.svg';
import javascriptIcon from 'devicon/icons/javascript/javascript-original.svg';
import typescriptIcon from 'devicon/icons/typescript/typescript-original.svg';
import cIcon from 'devicon/icons/c/c-original.svg';
import luaIcon from 'devicon/icons/lua/lua-original.svg';
import bashIcon from 'devicon/icons/bash/bash-original.svg';
import reactIcon from 'devicon/icons/react/react-original.svg';
import vuejsIcon from 'devicon/icons/vuejs/vuejs-original.svg';
import html5Icon from 'devicon/icons/html5/html5-original.svg';
import css3Icon from 'devicon/icons/css3/css3-original.svg';
import tailwindcssIcon from 'devicon/icons/tailwindcss/tailwindcss-original.svg';
import djangoIcon from 'devicon/icons/django/django-plain.svg';
import flaskIcon from 'devicon/icons/flask/flask-original.svg';
import fastapiIcon from 'devicon/icons/fastapi/fastapi-original.svg';
import postgresqlIcon from 'devicon/icons/postgresql/postgresql-original.svg';
import mysqlIcon from 'devicon/icons/mysql/mysql-original.svg';
import gitIcon from 'devicon/icons/git/git-original.svg';
import githubIcon from 'devicon/icons/github/github-original.svg';
import dockerIcon from 'devicon/icons/docker/docker-original.svg';
import linuxIcon from 'devicon/icons/linux/linux-original.svg';
import archlinuxIcon from 'devicon/icons/archlinux/archlinux-original.svg';
import neovimIcon from 'devicon/icons/neovim/neovim-original.svg';
import vimIcon from 'devicon/icons/vim/vim-original.svg';
import postmanIcon from 'devicon/icons/postman/postman-original.svg';
import { siteData } from '../data/portfolio';

const skillIcons = [
  { name: 'Python', src: pythonIcon },
  { name: 'JavaScript', src: javascriptIcon },
  { name: 'TypeScript', src: typescriptIcon },
  { name: 'C', src: cIcon },
  { name: 'Lua', src: luaIcon },
  { name: 'Bash', src: bashIcon, darkMode: 'brighten' },
  { name: 'React', src: reactIcon },
  { name: 'Vue.js', src: vuejsIcon },
  { name: 'HTML5', src: html5Icon },
  { name: 'CSS3', src: css3Icon },
  { name: 'Tailwind CSS', src: tailwindcssIcon },
  { name: 'Django', src: djangoIcon, darkMode: 'lighten' },
  { name: 'Flask', src: flaskIcon, darkMode: 'invert' },
  { name: 'FastAPI', src: fastapiIcon },
  { name: 'PostgreSQL', src: postgresqlIcon },
  { name: 'MySQL', src: mysqlIcon },
  { name: 'Git', src: gitIcon },
  { name: 'GitHub', src: githubIcon, darkMode: 'invert' },
  { name: 'Docker', src: dockerIcon },
  { name: 'Linux', src: linuxIcon },
  { name: 'Arch Linux', src: archlinuxIcon },
  { name: 'Neovim', src: neovimIcon },
  { name: 'Vim', src: vimIcon },
  { name: 'Postman', src: postmanIcon },
];

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section__header">
          <h2 id="skills-heading" className="section-title">
            {siteData.skillsSection.heading}
          </h2>
          <p className="section__note">{siteData.skillsSection.note}</p>
        </div>

        <ul className="skills-icon-row" aria-label="Tech stack and tools">
          {skillIcons.map((skill) => {
            const modifier =
              skill.darkMode === 'invert'
                ? ' skills-icon-img--invert-dark'
                : skill.darkMode === 'lighten'
                ? ' skills-icon-img--lighten-dark'
                : skill.darkMode === 'brighten'
                ? ' skills-icon-img--brighten-dark'
                : '';
            return (
              <li key={skill.name} className="skills-icon-item">
                <img
                  src={skill.src}
                  alt={skill.name}
                  title={skill.name}
                  width="64"
                  height="64"
                  loading="lazy"
                  className={`skills-icon-img${modifier}`}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
