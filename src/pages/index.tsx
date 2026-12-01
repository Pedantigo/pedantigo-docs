import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import AskAiRow from '@site/src/components/AskAiRow';
import SkillInstall from '@site/src/components/SkillInstall';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className={clsx('container', styles.heroContainer)}>
        <div className={styles.heroContent}>
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link
              className="button button--primary button--lg"
              to="/docs">
              Get Started
            </Link>
            <Link
              className="button button--outline button--lg"
              href="https://github.com/Pedantigo/pedantigo"
              style={{marginLeft: '1rem'}}>
              GitHub
            </Link>
          </div>
          <AskAiRow />
          <SkillInstall />
        </div>
        <div className={styles.heroImage}>
          <img src="/img/logo_large.png" alt="Pedantigo Mascot" className={styles.heroLogo} />
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Pydantic-inspired validation for Go"
      description="Struct tag-based validation, JSON schema generation, and streaming validation for Go">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
