import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ArtinSchreierTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">代数閉体より「少しだけ」小さい体は、どのくらいあるでしょうか。実閉体は、<InlineMath math="\sqrt{-1}" /> を添加するだけで代数閉体になります。</p>

            <p className="leading-relaxed">驚くべきことに、有限次の「少しだけ」はこれしかありません。代数閉包が有限次拡大になるなら、その次数は <InlineMath math="2" /> です。この節ではこの定理を証明し、ガロア群への応用を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理と証明</h2>

            <ContentBox type="theorem" title="Theorem 6.3-1 (アルティン・シュライアーの定理)">
                <p><InlineMath math="C" /> を代数閉体、<InlineMath math="K" /> をその部分体で <InlineMath math="1 < [C : K] < \infty" /> とする。このとき、<InlineMath math="C = K(\sqrt{-1})" /> で、<InlineMath math="K" /> は実閉体である。特に標数は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>標数 <InlineMath math="p" /> の場合、<InlineMath math="[K : K^p] \leq [C : K^p] = [C^p : K^p] = [C : K]" /> は有限なので、Theorem 2.1-1 により <InlineMath math="[K : K^p] = [C : C^p] = 1" /> で、<InlineMath math="K" /> は完全体である。よって <InlineMath math="C/K" /> はガロア拡大である。</p>
                <p className="mt-2"><InlineMath math="i = \sqrt{-1}" /> とし、<InlineMath math="C \neq K(i)" /> と仮定する。<InlineMath math="\mathrm{Gal}(C/K(i))" /> は素数位数 <InlineMath math="\ell" /> の元をもつので、<InlineMath math="i \in L" />、<InlineMath math="[C : L] = \ell" /> となる中間体 <InlineMath math="L" /> がある。</p>
                <p className="mt-2"><InlineMath math="\ell" /> が標数 <InlineMath math="p" /> のとき、<InlineMath math="C = L(\alpha)" />、<InlineMath math="\alpha^p - \alpha = a \in L" /> である（Theorem 3.6-1）。<InlineMath math="\beta^p - \beta = a \alpha^{p-1}" /> となる <InlineMath math="\beta \in C" /> を <InlineMath math="\displaystyle \beta = \sum_{j < p} b_j \alpha^j" />（<InlineMath math="b_j \in L" />）と書くと、<InlineMath math="\alpha^{p-1}" /> の係数から <InlineMath math="b_{p-1}^p - b_{p-1} = a" /> となる。これは <InlineMath math="a \notin \wp(L)" /> に反する。</p>
                <p className="mt-2"><InlineMath math="\ell" /> が標数と異なるとき、1 の原始 <InlineMath math="\ell" /> 乗根を添加する次数は <InlineMath math="\ell - 1" /> 以下で <InlineMath math="\ell" /> の約数なので、<InlineMath math="L" /> はそれを含む。クンマー理論により <InlineMath math="C = L(\alpha)" />、<InlineMath math="\alpha^\ell = a \in L" /> である。<InlineMath math="\beta^\ell = \alpha" /> となる <InlineMath math="\beta \in C" /> の <InlineMath math="N = N_{C/L}(\beta)" /> について、次が成り立つ。</p>
                <BlockMath math="N^\ell = N_{C/L}(\alpha) = (-1)^{\ell - 1} a" />
                <p className="mt-2"><InlineMath math="\ell" /> が奇数なら <InlineMath math="a = N^\ell" />、<InlineMath math="\ell = 2" /> なら <InlineMath math="a = (i N)^2" /> で、どちらも <InlineMath math="a" /> が <InlineMath math="L" /> の <InlineMath math="\ell" /> 乗でないことに反する。</p>
                <p className="mt-2">よって <InlineMath math="C = K(i)" /> で、Theorem 6.2-1 により <InlineMath math="K" /> は実閉体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同じ主張は、素数次の拡大ごとに見ると分かりやすくなります。なお、拡大次数が有限という仮定は欠かせません。</p>

            <ContentBox type="example" title="Example 6.3-1 (有限次でない場合)">
                <p><InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{F}_p" />、<InlineMath math="\mathbb{C}(t)" /> は実閉体でなく代数閉体でもないので、代数閉包は無限次拡大である。一方、実の代数的数の体の代数閉包は 2 次拡大である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対ガロア群の有限位数の元</h2>

            <p className="leading-relaxed">この定理を絶対ガロア群の言葉に直すと、群の形を強く制限する主張になります。単位元でない有限位数の元は、位数 <InlineMath math="2" /> に限ります。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (有限位数の元)">
                <p>任意の体 <InlineMath math="F" /> の絶対ガロア群 <InlineMath math="G_F" /> で、有限位数の元の位数は <InlineMath math="1" /> か <InlineMath math="2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma \in G_F" /> の位数を <InlineMath math="n > 1" /> とする。<InlineMath math="\Omega" /> を <InlineMath math="F" /> の代数閉包とすると、Theorem 2.4-2 により <InlineMath math="\sigma" /> は同じ位数の <InlineMath math="\Omega" /> の自己同型に延びる。固定体 <InlineMath math="K" /> について、アルティンの定理から <InlineMath math="[\Omega : K] = n" /> は有限である。Theorem 6.3-1 により <InlineMath math="n = 2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有理数体では、位数 <InlineMath math="2" /> の元は複素共役の共役として現れます。代数的な数を複素数の中に埋め込む方法が、順序の選び方に対応しています。</p>

            <ContentBox type="example" title="Example 6.3-2 (有理数体の位数 2 の元)">
                <p><InlineMath math="\sigma \in \mathrm{Gal}(\overline{\mathbb{Q}}/\mathbb{Q})" /> が位数 <InlineMath math="2" /> なら、固定体は実閉体で <InlineMath math="\mathbb{Q}" /> の実閉包である。Theorem 6.2-3 により、それは実の代数的数の体と同型である。その同型を <InlineMath math="\overline{\mathbb{Q}}" /> の自己同型に延長すると、<InlineMath math="\sigma" /> は複素共役と共役になる。</p>
            </ContentBox>

            <p className="leading-relaxed">有限体の場合に見た、絶対ガロア群にねじれ元がないという結果は、この定理とも整合しています。</p>

            <ContentBox type="remark" title="体の算術への影響">
                <p><InlineMath math="G_F" /> にねじれ元があることと、<InlineMath math="F" /> の代数拡大に実閉体があること、つまり <InlineMath math="F" /> に順序があることは、標数 <InlineMath math="0" /> で同値です。体の順序という性質が、ガロア群の中に埋め込まれています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、代数閉包が有限次になる場合を完全に決定しました。次の節では、順序体の理論を、多項式の正値性の問題に応用します。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="1 < [C : K] < \infty" /> なら <InlineMath math="C = K(\sqrt{-1})" /> で、<InlineMath math="K" /> は実閉体である。</li>
                    <li>絶対ガロア群の有限位数の元は、位数が <InlineMath math="1" /> か <InlineMath math="2" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
