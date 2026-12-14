import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function PurelyTranscendentalDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">超越基底を使うと、どんな拡大も「不定元を添加する部分」と「代数拡大の部分」の 2 段に分けられます。後半は、これまでのガロア理論などで調べられます。</p>

            <p className="leading-relaxed">そこでこの節では、前半の部分にあたる純超越拡大の性質と、分解の仕方が一意でないことを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">純超越拡大</h2>

            <ContentBox type="definition" title="Definition 1.4-1 (純超越拡大)">
                <p><InlineMath math="F" /> 上代数的独立な集合 <InlineMath math="S" /> によって <InlineMath math="K = F(S)" /> と書けるとき、<InlineMath math="K/F" /> を<b>純超越拡大（purely transcendental extension）</b>という。有理拡大ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (生成元を取り替える)">
                <p><InlineMath math="F(t^2, t^3)" /> は <InlineMath math="t = t^3 / t^2" /> を含むので <InlineMath math="F(t)" /> に等しく、<InlineMath math="F" /> の純超越拡大である。生成元が独立でなくても、別の独立な生成元がとれれば純超越拡大である。</p>
            </ContentBox>

            <p className="leading-relaxed">純超越拡大は、不定元を加えただけの拡大です。そのため、基礎体になかった方程式の解が、新しく現れることはありません。次の命題がこれを述べます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (基礎体の代数的閉性)">
                <p><InlineMath math="K/F" /> が純超越拡大で、<InlineMath math="\alpha \in K" /> が <InlineMath math="F" /> 上代数的ならば、<InlineMath math="\alpha \in F" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha" /> は有限個の不定元の有理式なので、<InlineMath math="K = F(x_1, \ldots, x_n)" /> としてよい。<InlineMath math="n = 1" /> のとき、<InlineMath math="\alpha = p/q" />（<InlineMath math="p, q \in F[x]" /> は互いに素）と書き、<InlineMath math="\alpha \neq 0" /> の最小多項式を <InlineMath math="y^d + c_{d-1} y^{d-1} + \cdots + c_0" />（<InlineMath math="c_0 \neq 0" />）とする。<InlineMath math="q^d" /> を掛けると</p>
                <BlockMath math="p^d + c_{d-1} p^{d-1} q + \cdots + c_0 q^d = 0" />
                <p className="mt-2">となる。よって <InlineMath math="q" /> は <InlineMath math="p^d" /> を割り、<InlineMath math="p" /> は <InlineMath math="c_0 q^d" /> を割る。互いに素なので <InlineMath math="p, q" /> は定数で、<InlineMath math="\alpha \in F" /> である。</p>
                <p className="mt-2"><InlineMath math="n \geq 2" /> のとき、<InlineMath math="\alpha" /> は <InlineMath math="F(x_1, \ldots, x_{n-1})" /> 上でも代数的なので、<InlineMath math="n = 1" /> の場合から <InlineMath math="\alpha \in F(x_1, \ldots, x_{n-1})" /> である。帰納法の仮定により <InlineMath math="\alpha \in F" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質は、ある体が純超越拡大でないことを示すのに使えます。基礎体の上で代数的な、新しい元が見つかれば、それだけで純超越でないとわかります。</p>

            <ContentBox type="example" title="Example 1.4-2 (虚数単位を含まない)">
                <p><InlineMath math="\mathbb{R}(x, y)" /> に <InlineMath math="r^2 = -1" /> となる元はない。あれば <InlineMath math="r" /> は <InlineMath math="\mathbb{R}" /> 上代数的なので <InlineMath math="r \in \mathbb{R}" /> となり、矛盾する。したがって <InlineMath math="\mathbb{C}(x)" /> は <InlineMath math="\mathbb{R}" /> の純超越拡大でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数拡大との 2 段階分解</h2>

            <p className="leading-relaxed">超越基底をとれば、どんな拡大も次の形に分かれます。基底が生成する純超越拡大を中間体にすると、その上は代数拡大になります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (2 段階分解)">
                <p>任意の体の拡大 <InlineMath math="K/F" /> には、中間体 <InlineMath math="E" /> で、<InlineMath math="E/F" /> が純超越拡大、<InlineMath math="K/E" /> が代数拡大であるものが存在する。<InlineMath math="K/F" /> が有限生成なら、<InlineMath math="K/E" /> は有限次拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>超越基底 <InlineMath math="S" />（Theorem 1.2-1）をとり、<InlineMath math="E = F(S)" /> とする。超越基底の定義から結論を得る。<InlineMath math="K/F" /> が有限生成なら、<InlineMath math="K" /> は <InlineMath math="E" /> 上有限生成な代数拡大なので有限次である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>拡大の 2 段階分解。下の段は純超越拡大、上の段は代数拡大である。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">この分解は便利ですが、中間体 <InlineMath math="E" /> の取り方は 1 つではありません。同じ体でも、取り方によって上の段の次数が変わります。円の関数体で、この現象を見ます。</p>

            <ContentBox type="example" title="Example 1.4-3 (円の関数体)">
                <p><InlineMath math="K = \mathbb{Q}(t, s)" />、<InlineMath math="s^2 = 1 - t^2" /> とする。<InlineMath math="E = \mathbb{Q}(t)" /> とすると <InlineMath math="[K : E] = 2" /> である。一方、<InlineMath math="u = s / (1 + t)" /> とおくと</p>
                <BlockMath math="t = \frac{1 - u^2}{1 + u^2}, \quad s = \frac{2u}{1 + u^2}" />
                <p className="mt-2">となるので <InlineMath math="K = \mathbb{Q}(u)" /> である。したがって <InlineMath math="K" /> 自体が純超越拡大である。</p>
            </ContentBox>

            <p className="leading-relaxed">円の関数体は、取り方を工夫すると、全体が純超越拡大になりました。しかし、いつもそうできるわけではありません。どう取り直しても純超越にならない体もあります。</p>

            <ContentBox type="example" title="Example 1.4-4 (純超越でない超越次数 1 の体)">
                <p><InlineMath math="K = \mathbb{R}(x, y)" />、<InlineMath math="x^2 + y^2 = -1" /> とする。超越次数は <InlineMath math="1" /> である。<InlineMath math="K" /> が純超越なら <InlineMath math="K \cong \mathbb{R}(u)" /> で、<InlineMath math="-1 = f(u)^2 + g(u)^2" /> となる有理関数 <InlineMath math="f, g" /> がある。<InlineMath math="f, g" /> の分母が <InlineMath math="0" /> でない実数 <InlineMath math="u" /> を代入すると、右辺は <InlineMath math="0" /> 以上、左辺は <InlineMath math="-1" /> となり矛盾する。</p>
            </ContentBox>

            <p className="leading-relaxed">与えられた体が有理関数体と同型かどうかは、一見すると体だけの問題です。実は、代数幾何で、図形を媒介変数で表せるかという有理性問題そのものです。</p>

            <ContentBox type="remark" title="有理性問題">
                <p>純超越拡大の中間体はまた純超越でしょうか。超越次数が 1 なら肯定的で、これがリューロートの定理です（§7.2）。超越次数が高くなると一般には成り立ちません。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、超越基底と超越次数を導入し、拡大を 2 段に分解しました。次の章では視点を代数拡大に戻し、正の標数で現れる非分離性を調べます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>独立な集合で生成される拡大が純超越拡大である。</li>
                    <li>純超越拡大では、基礎体上代数的な元は基礎体の元に限る。</li>
                    <li>任意の拡大は、純超越拡大と代数拡大の 2 段に分かれる。分け方は一意でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
