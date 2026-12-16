import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_5_1 } from '../figures/Figures';

export default function HierarchyOfDomains() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 5 章から第 7 章で、整数の性質を段階的に一般化した整域のクラスを導入しました。この節ではそれらの包含関係をまとめ、各包含が真であることを具体例で確かめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">包含関係</h2>

            <p className="leading-relaxed">
                これまでの定理をつなぐと、次の包含関係が得られます。左のクラスほど条件が強く、整数に近い算術が成り立ちます。ED では割り算が、PID ではイデアルが1つの元で生成されることが、UFD では素因数分解の一意性が保証されます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (整域のクラスの包含関係)">
                <p>次の包含関係が成り立つ。</p>
                <p className="mt-2"><InlineMath math="\{\text{体}\} \subset \{\mathrm{ED}\} \subset \{\mathrm{PID}\} \subset \{\mathrm{UFD}\} \subset \{\text{整域}\}" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>体 <InlineMath math="F" /> は、<InlineMath math="\delta(a) = 0" />（<InlineMath math="a \neq 0" />）をユークリッド関数とする ED である。実際 <InlineMath math="b \neq 0" /> なら <InlineMath math="a = (ab^{-1})b + 0" /> と余り <InlineMath math="0" /> で割れる。ED <InlineMath math="\subset" /> PID は Theorem 6.2-1、PID <InlineMath math="\subset" /> UFD は Theorem 7.3-1 である。UFD は定義により整域である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                体がユークリッド整域であることを、定義に戻って確かめておきます。
            </p>

            <ContentBox type="example" title="Example 7.5-1 (体のユークリッド関数)">
                <p><InlineMath math="\mathbb{Q}" /> で <InlineMath math="\delta \equiv 0" /> とする。<InlineMath math="a = 3" />、<InlineMath math="b = 2" /> なら <InlineMath math="3 = \frac{3}{2} \cdot 2 + 0" /> で余りは <InlineMath math="0" /> である。体では常に割り切れるので、<InlineMath math="\delta" /> の値を比べる必要がない。このとき単元は <InlineMath math="0" /> でない元全体で、<InlineMath math="\delta(u) = \delta(1) = 0" /> となり、Proposition 5.1-2 とも整合する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">包含が真であることを示す例</h2>

            <p className="leading-relaxed">
                各包含が等号でないことを、境界にある例で確かめます。最初の 3 つはこれまでの結果から従い、最後の 1 つは主張の紹介にとどめます。
            </p>

            <ContentBox type="example" title="Example 7.5-2 (ED だが体でない)">
                <p><InlineMath math="\mathbb{Z}" /> は ED である（Example 5.1-1）が、<InlineMath math="2" /> は単元でないので体ではない。同様に <InlineMath math="F[x]" /> と <InlineMath math="\mathbb{Z}[i]" /> も ED だが体でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-3 (UFD だが PID でない)">
                <p><InlineMath math="\mathbb{Z}[x]" /> は UFD である（Theorem 8.3-1 で示す）が、イデアル <InlineMath math="(2, x)" /> が主イデアルでないので PID ではない（Proposition 6.1-1）。体 <InlineMath math="F" /> 上の 2 変数多項式環 <InlineMath math="F[x, y]" /> も UFD だが PID でない（Example 8.1-3）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-4 (整域だが UFD でない)">
                <p><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> は <InlineMath math="\mathbb{C}" /> の部分環なので整域であるが、<InlineMath math="6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})" /> が 2 通りの既約分解をもつので UFD でない（Example 7.2-2）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-5 (PID だが ED でない)">
                <p><InlineMath math="\alpha = (1 + \sqrt{-19})/2" /> とし、<InlineMath math="D = \mathbb{Z}[\alpha]" /> を考える。<InlineMath math="\alpha" /> は <InlineMath math="\alpha^2 - \alpha + 5 = 0" /> を満たし、<InlineMath math="D = \{a + b\alpha \mid a, b \in \mathbb{Z}\}" /> は環になる。<InlineMath math="D" /> は PID であるが ED でないことが知られている。ED でないことは §6.2 の備考で述べたモツキンの判定法から示され、PID であることの証明には代数的整数論（類数の計算）が必要である。ここでは主張の紹介にとどめる。</p>
            </ContentBox>

            <Figure label="Figure 7.5-1" caption={<>整域の包含関係と、各階層で止まる例。</>}>
                <Fig7_5_1 />
            </Figure>

            <p className="leading-relaxed">
                図のように、4つの包含はどれも真の包含です。特に「PID だが ED でない」例は、どんな関数をとっても割り算ができないことを示す必要があるため、他の例より証明が難しくなります。逆に、ある環が ED であると分かれば、PID であることも UFD であることも自動的に従います。具体的な環を調べるときは、まず ED かどうか（ユークリッド関数が見つかるか）を試すのが近道です。
            </p>

            <p className="leading-relaxed">
                最後に、各クラスで成り立つ性質を比較表にまとめます。
            </p>

            <ContentBox type="remark" title="各クラスの性質の比較">
                <p>下の表で、○は成り立つこと、×は一般には成り立たないことを表します。</p>
                <div className="overflow-x-auto mt-2">
                    <table className="min-w-full text-sm">
                        <thead>
                            <tr>
                                <th className="px-2 py-1 text-left">性質</th>
                                <th className="px-2 py-1">ED</th>
                                <th className="px-2 py-1">PID</th>
                                <th className="px-2 py-1">UFD</th>
                                <th className="px-2 py-1">整域</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td className="px-2 py-1">互除法</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">×</td><td className="px-2 py-1 text-center">×</td><td className="px-2 py-1 text-center">×</td></tr>
                            <tr><td className="px-2 py-1">ベズーの等式</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">×</td><td className="px-2 py-1 text-center">×</td></tr>
                            <tr><td className="px-2 py-1">最大公約数の存在</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">×</td></tr>
                            <tr><td className="px-2 py-1">既約元は素元</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">×</td></tr>
                            <tr><td className="px-2 py-1">非零素イデアルは極大</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">○</td><td className="px-2 py-1 text-center">×</td><td className="px-2 py-1 text-center">×</td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">代数的整数論では、<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> のような UFD でない整域でも、イデアルの素イデアル分解が一意であるデデキント整域が中心的な役割を果たします（代数数論）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>体 <InlineMath math="\subset" /> ED <InlineMath math="\subset" /> PID <InlineMath math="\subset" /> UFD <InlineMath math="\subset" /> 整域 が成り立つ。</li>
                    <li><InlineMath math="\mathbb{Z}" /> は ED だが体でなく、<InlineMath math="\mathbb{Z}[x]" /> は UFD だが PID でなく、<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> は整域だが UFD でない。</li>
                    <li><InlineMath math="\mathbb{Z}[(1 + \sqrt{-19})/2]" /> は PID だが ED でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
