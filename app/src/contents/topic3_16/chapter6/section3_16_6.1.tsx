import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1, Fig6_1_2 } from '../figures/Figures';

export default function Adjunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">「自由ベクトル空間からの線形写像は、基底の行き先を決める写像と同じである」。このように、ある関手を左辺に施すことと、別の関手を右辺に施すことが、射の集合の上で入れ替わる現象は、数学の至るところに現れます。これを随伴といいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">hom 集合による定義</h2>
            <p className="leading-relaxed">自由と忘却の対応を、一般の関手の組として定式化します。冒頭の例では、自由ベクトル空間を作る関手と、ベクトル空間を集合とみなす忘却関手の組を考えました。線形写像 <InlineMath math="k^{(S)} \to V" /> と写像 <InlineMath math="S \to V" /> が 1 対 1 に対応し、しかもその対応が <InlineMath math="S" /> や <InlineMath math="V" /> の取り替えと両立する、というのが次の定義の中身です。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (随伴)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> と <InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> の<b>随伴（adjunction）</b>とは、対象 <InlineMath math="A \in \mathcal{C}" />、<InlineMath math="B \in \mathcal{D}" /> についての全単射の族</p>
                <BlockMath math="\varphi_{A, B} \colon \mathrm{Hom}_{\mathcal{D}}(F A, B) \to \mathrm{Hom}_{\mathcal{C}}(A, G B)" />
                <p>で、<InlineMath math="A" /> と <InlineMath math="B" /> について自然なものをいう。自然とは、任意の <InlineMath math="a \colon A' \to A" />、<InlineMath math="b \colon B \to B'" />、<InlineMath math="f \colon FA \to B" /> について次が成り立つことである。</p>
                <BlockMath math="\varphi(b \circ f \circ F a) = G b \circ \varphi(f) \circ a" />
                <p>このとき <InlineMath math="F" /> を <InlineMath math="G" /> の<b>左随伴（left adjoint）</b>、<InlineMath math="G" /> を <InlineMath math="F" /> の<b>右随伴（right adjoint）</b>といい、<InlineMath math="F \dashv G" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (自由ベクトル空間)">
                <p><InlineMath math="F S = k^{(S)}" />、<InlineMath math="U" /> を忘却関手とする。線形写像 <InlineMath math="f \colon k^{(S)} \to V" /> を基底への制限 <InlineMath math="\varphi(f) = f|_S" /> に送ると、全単射になる。<InlineMath math="a \colon S' \to S" />、<InlineMath math="b \colon V \to V'" /> について、<InlineMath math="b f F a" /> を <InlineMath math="s \in S'" /> に適用すると <InlineMath math="b(f(a(s)))" /> なので、自然性が成り立つ。よって <InlineMath math="F \dashv U" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>随伴の様子。一般の場合を示した。</>}>
                <Fig6_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単位と余単位</h2>
            <p className="leading-relaxed">随伴の全単射には、特別な射の族が付随します。恒等射の行き先を見るのは、米田の補題と同じ考え方です。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (単位・余単位)">
                <p>随伴 <InlineMath math="F \dashv G" /> に対し、次の射をそれぞれ<b>単位（unit）</b>、<b>余単位（counit）</b>の成分という。</p>
                <BlockMath math="\begin{aligned} \eta_A &= \varphi(\mathrm{id}_{F A}) \colon A \to G F A, \\ \varepsilon_B &= \varphi^{-1}(\mathrm{id}_{G B}) \colon F G B \to B \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (自由ベクトル空間の単位と余単位)">
                <p>Example 6.1-1 では、<InlineMath math="\eta_S \colon S \to U k^{(S)}" /> は基底の埋め込みである。<InlineMath math="\varepsilon_V \colon k^{(U V)} \to V" /> は、<InlineMath math="V" /> の元を基底とする形式的な一次結合 <InlineMath math="\displaystyle \sum c_i [v_i]" /> を、<InlineMath math="V" /> の中で実際に計算した元 <InlineMath math="\displaystyle \sum c_i v_i" /> に送る。</p>
            </ContentBox>
            <p className="leading-relaxed">全単射 <InlineMath math="\varphi" /> は、単位と余単位から完全に復元できます。自由ベクトル空間の場合、写像 <InlineMath math="g \colon S \to V" /> から線形写像を作るには、<InlineMath math="g" /> を基底の行き先とみて、線形に拡張すればよいのでした。これは「<InlineMath math="F g" /> で一次結合を写し、余単位で実際に和を計算する」操作として書けます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (単位と余単位による表示)">
                <p>随伴 <InlineMath math="F \dashv G" /> について次が成り立つ。</p>
                <p>(1) <InlineMath math="\varphi(f) = G f \circ \eta_A" />、<InlineMath math="\varphi^{-1}(g) = \varepsilon_B \circ F g" /> である。</p>
                <p>(2) <InlineMath math="\eta \colon \mathrm{Id}_{\mathcal{C}} \Rightarrow G F" /> と <InlineMath math="\varepsilon \colon F G \Rightarrow \mathrm{Id}_{\mathcal{D}}" /> は自然変換である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 自然性により <InlineMath math="\varphi(f \circ \mathrm{id}_{FA}) = G f \circ \varphi(\mathrm{id}_{FA}) = G f\, \eta_A" /> である。<InlineMath math="\varphi(\varepsilon_B F g) = \varphi(\varepsilon_B)\, g = g" /> なので、後半も従う。</p>
                <p>(2) <InlineMath math="a \colon A \to A'" /> について、(1) と自然性により次の2式を得る。</p>
                <BlockMath math="\begin{aligned} \varphi(F a) &= G F a \circ \eta_A, \\ \varphi(F a) &= \varphi(\mathrm{id}_{F A'}) \circ a = \eta_{A'} \circ a \end{aligned}" />
                <p>よって <InlineMath math="\eta" /> は自然である。<InlineMath math="\varepsilon" /> の自然性は、双対の議論による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆に、単位と余単位の組から随伴を作るための条件がわかります。単位と余単位は、一方の関手を施してから他方の関手で戻る射です。そのため、2 つを続けて使ったときに、もとに戻るかどうかが問題になります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (三角恒等式)">
                <p>自然変換 <InlineMath math="\eta \colon \mathrm{Id} \Rightarrow G F" />、<InlineMath math="\varepsilon \colon F G \Rightarrow \mathrm{Id}" /> が随伴 <InlineMath math="F \dashv G" /> の単位と余単位であるための必要十分条件は、次の2つの<b>三角恒等式（triangle identities）</b>が成り立つことである。</p>
                <BlockMath math="\begin{aligned} \varepsilon_{F A} \circ F \eta_A &= \mathrm{id}_{F A}, \\ G \varepsilon_B \circ \eta_{G B} &= \mathrm{id}_{G B} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性。Proposition 6.1-1 (1) を使う。<InlineMath math="\mathrm{id}_{FA} = \varphi^{-1}(\eta_A) = \varepsilon_{FA}\, F \eta_A" /> である。また <InlineMath math="\mathrm{id}_{GB} = \varphi(\varepsilon_B) = G \varepsilon_B\, \eta_{GB}" /> である。</p>
                <p>十分性。<InlineMath math="\varphi(f) = G f\, \eta_A" />、<InlineMath math="\psi(g) = \varepsilon_B\, F g" /> と定める。<InlineMath math="\varepsilon" /> の自然性と第1式により、次のようになる。</p>
                <BlockMath math="\begin{aligned} \psi(\varphi f) &= \varepsilon_B\, F G f\, F \eta_A \\ &= f\, \varepsilon_{F A}\, F \eta_A = f \end{aligned}" />
                <p>同様に <InlineMath math="\eta" /> の自然性と第2式により <InlineMath math="\varphi(\psi g) = g" /> である。<InlineMath math="\varphi" /> の自然性は、<InlineMath math="\eta" /> の自然性から <InlineMath math="G(b f F a)\, \eta_{A'} = G b\, G f\, \eta_A\, a" /> となることで従う。この随伴の単位は <InlineMath math="\varphi(\mathrm{id}) = \eta_A" />、余単位は <InlineMath math="\psi(\mathrm{id}) = \varepsilon_B" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.1-2" caption={<>随伴の三角恒等式。</>}>
                <Fig6_1_2 />
            </Figure>
            <p className="leading-relaxed">随伴を作るもう一つの方法は、普遍射を使うことです。この形が、実際の応用では最もよく使われます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (普遍射による随伴の構成)">
                <p>関手 <InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> が左随伴をもつための必要十分条件は、<InlineMath math="\mathcal{C}" /> の各対象 <InlineMath math="A" /> から <InlineMath math="G" /> への普遍射が存在することである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性。<InlineMath math="F \dashv G" /> とする。<InlineMath math="g \colon A \to G X" /> に対し、<InlineMath math="G(\overline{g}) \eta_A = g" /> は <InlineMath math="\varphi(\overline{g}) = g" /> と同じなので、<InlineMath math="\overline{g} = \varphi^{-1}(g)" /> がただ1つの解である。</p>
                <p>十分性。普遍射 <InlineMath math="\eta_A \colon A \to G F A" /> をとると、Proposition 2.2-1 により <InlineMath math="F" /> は関手になり、<InlineMath math="\eta" /> は自然である。<InlineMath math="\varphi(f) = G f\, \eta_A" /> は、普遍性により全単射である。自然性は、<InlineMath math="G(b f F a)\, \eta_{A'} = G b\, G f\, \eta_A\, a" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、Example 2.2-2、Example 2.2-3 の普遍射は、そのまま随伴を与えます。</p>

            <ContentBox type="remark" title="随伴の読み方">
                <p><InlineMath math="F \dashv G" /> の記号では、短い横棒の側が左随伴です。左随伴は「射の始域」で働き、右随伴は「射の終域」で働く、と覚えると混乱しません。随伴の概念は、1958年にカンが導入しました。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、さまざまな分野の随伴を見ていきます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>随伴は、<InlineMath math="\mathrm{Hom}(FA, B) \cong \mathrm{Hom}(A, GB)" /> という自然な全単射である。</li>
                    <li>単位と余単位は、恒等射に対応する射である。</li>
                    <li>三角恒等式を満たす自然変換の組は、随伴を定める。</li>
                    <li>左随伴があることは、各対象に普遍射があることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
