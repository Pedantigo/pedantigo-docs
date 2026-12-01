import {useEffect, useRef, useState} from 'react';
import type {ReactElement} from 'react';
import styles from './styles.module.css';

const INSTALL_COMMAND = 'npx skills add Pedantigo/skills';
const COPIED_RESET_MS = 2000;

/** Renders the agent-skill install command with a copy button. */
export default function SkillInstall(): ReactElement {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  // The clipboard is touched only in this handler, never during (server) render.
  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS);
  };

  return (
    <div className={styles.block}>
      <span className={styles.heading}>Using an AI coding agent? Install the Pedantigo skill:</span>
      <div className={styles.box}>
        <code className={styles.code}>{INSTALL_COMMAND}</code>
        <button
          type="button"
          className={styles.copyButton}
          aria-label={copied ? 'Copied' : 'Copy install command'}
          onClick={handleCopy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
