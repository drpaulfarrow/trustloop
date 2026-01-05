import fs from 'node:fs/promises'
import path from 'node:path'

export async function readCompanyMarkdown(companySlug: string): Promise<string> {
  const filePath = path.join(process.cwd(), 'content', 'companies', `${companySlug}.md`)

  try {
    return await fs.readFile(filePath, 'utf8')
  } catch {
    return `# Notes\n\nNo notes found for **${companySlug}** yet.\n\nCreate: \`content/companies/${companySlug}.md\``
  }
}
