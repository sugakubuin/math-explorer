import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4148 } from '../figures/Figures';

export default function Content4_14_4_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの章では、テンソル代数を割ることで、対称代数、外積代数、クリフォード代数を作ってきました。どれも「2つの元を掛けて1つの元を作る」構造をもつ代数です。この章では、逆向きの操作、つまり「1つの元を2つの元の組に分ける」構造を考えます。</p>

            <p className="leading-relaxed">こうした構造は不思議に見えますが、自然な場面に現れます。群の上の関数 <InlineMath math="f" /> に対して、<InlineMath math="(g, h) \mapsto f(gh)" /> という2変数の関数を作る操作は、その一例です。掛け算の情報が、関数の側では分解の操作として現れるのです。以下、<InlineMath math="K" /> を体とし、テンソル積はすべて <InlineMath math="K" /> 上でとります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">矢印で書いた代数と余代数</h2>

            <p className="leading-relaxed">まず、代数の定義を線形写像だけで書き直します。<InlineMath math="K" />-代数 <InlineMath math="A" /> の積は、線形写像 <InlineMath math="\mu : A \otimes A \to A" /> とみなせます。単位元は、<InlineMath math="\eta(1) = 1" /> で定まる線形写像 <InlineMath math="\eta : K \to A" /> とみなせます。結合法則は</p>

            <BlockMath math="\mu \circ (\mu \otimes \mathrm{id}) = \mu \circ (\mathrm{id} \otimes \mu)" />

            <p className="leading-relaxed">という写像の等式になります。この等式の矢印をすべて逆向きにすると、次の定義が得られます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (余代数)">
                <p>ベクトル空間 <InlineMath math="C" /> と線形写像 <InlineMath math="\Delta : C \to C \otimes C" />、<InlineMath math="\varepsilon : C \to K" /> の組が</p>
                <BlockMath math="\begin{aligned} (\Delta \otimes \mathrm{id}) \circ \Delta &= (\mathrm{id} \otimes \Delta) \circ \Delta, \\ (\varepsilon \otimes \mathrm{id}) \circ \Delta &= \mathrm{id} = (\mathrm{id} \otimes \varepsilon) \circ \Delta \end{aligned}" />
                <p className="mt-2">を満たすとき、<InlineMath math="C" /> を<b>余代数</b>（coalgebra）という。<InlineMath math="\Delta" /> を<b>余積</b>（comultiplication、coproduct）、<InlineMath math="\varepsilon" /> を<b>余単位</b>（counit）という。ここで <InlineMath math="K \otimes C" /> と <InlineMath math="C \otimes K" /> は <InlineMath math="C" /> と同一視する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (集合の余代数とべきの余代数)">
                <p>集合 <InlineMath math="X" /> を基底とするベクトル空間に、<InlineMath math="\Delta x = x \otimes x" />、<InlineMath math="\varepsilon x = 1" /> を定めると余代数になる。また <InlineMath math="c_0, c_1, c_2, \ldots" /> を基底とする空間に</p>
                <BlockMath math="\Delta c_n = \sum_{i=0}^{n} c_i \otimes c_{n-i}" />
                <p className="mt-2">と、<InlineMath math="\varepsilon c_0 = 1" />、<InlineMath math="\varepsilon c_n = 0" />（<InlineMath math="n \geq 1" />）を定めても余代数になる。余結合法則の両辺は、ともに <InlineMath math="i + j + k = n" /> にわたる <InlineMath math="c_i \otimes c_j \otimes c_k" /> の和である。</p>
            </ContentBox>

            <p className="leading-relaxed">余結合法則は、次の図式が可換であることです。どちらの順に分解しても、3つ組は同じになります。</p>

            <Figure label="Figure 4.1-1" caption={<>余結合法則の図式。代数の結合法則の図式で、すべての矢印を逆にしたものになる</>}>
                <Fig4148 />
            </Figure>

            <p className="leading-relaxed">余積の値はふつう複数の純粋テンソルの和になります。それを</p>

            <BlockMath math="\Delta x = \sum x_{(1)} \otimes x_{(2)}" />

            <p className="leading-relaxed">と略記するのが<b>スウィードラーの記法</b>（Sweedler notation）です。添字は、和の中の第1因子と第2因子を表すだけの記号です。</p>

            <p className="leading-relaxed">代数の場合の可換性に対応する条件も定義できます。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (余可換性と群的元)">
                <p><InlineMath math="\tau(a \otimes b) = b \otimes a" /> とする。<InlineMath math="\tau \circ \Delta = \Delta" /> を満たす余代数を<b>余可換</b>（cocommutative）という。また <InlineMath math="\Delta g = g \otimes g" />、<InlineMath math="\varepsilon g = 1" /> を満たす <InlineMath math="g" /> を<b>群的元</b>（group-like element）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (余可換な例とそうでない例)">
                <p>集合 <InlineMath math="X" /> の余代数は余可換で、<InlineMath math="x \in X" /> は群的元である。一方、<InlineMath math="x_{ij}" />（<InlineMath math="1 \leq i, j \leq 2" />）を基底とする空間に</p>
                <BlockMath math="\Delta x_{ij} = \sum_{k} x_{ik} \otimes x_{kj}, \quad \varepsilon x_{ij} = \delta_{ij}" />
                <p className="mt-2">を定めた余代数は、行列の積の規則をまねたもので、余可換でない。</p>
            </ContentBox>

            <p className="leading-relaxed">群的元には、基底のような性質があります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (群的元の一次独立性)">
                <p>余代数の相異なる群的元は一次独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一次独立な群的元 <InlineMath math="g_1, \ldots, g_r" /> の線形結合で表される群的元 <InlineMath math="\displaystyle g = \sum a_i g_i" /> があるとする。<InlineMath math="\Delta g" /> を2通りに計算すると</p>
                <BlockMath math="\sum_i a_i \, g_i \otimes g_i = \sum_{i, j} a_i a_j \, g_i \otimes g_j" />
                <p className="mt-2">となる。<InlineMath math="g_i \otimes g_j" /> は一次独立だから、<InlineMath math="a_i a_j = 0" />（<InlineMath math="i \neq j" />）、<InlineMath math="a_i^2 = a_i" /> である。<InlineMath math="\displaystyle \varepsilon g = \sum a_i = 1" /> と合わせると、ある <InlineMath math="i" /> で <InlineMath math="a_i = 1" />、ほかは <InlineMath math="0" /> となり、<InlineMath math="g = g_i" /> である。</p>
                <p className="mt-2">もし群的元の一次従属な組があれば、その中の一次独立な部分を最大にとることで、この形の関係が現れる。よって相異なる群的元は一次独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数との双対性</h2>

            <p className="leading-relaxed">矢印を反転させる操作は、双対空間をとる操作で実現できます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (余代数と代数の双対性)">
                <p>次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>余代数 <InlineMath math="C" /> の双対空間 <InlineMath math="C^*" /> は、<InlineMath math="\varepsilon" /> を単位元とし、次の積で代数になる。</li>
                </ul>
                <BlockMath math="(f g)(x) = \sum f(x_{(1)}) \, g(x_{(2)})" />
                <ul className="list-disc list-inside space-y-1">
                    <li>有限次元の代数 <InlineMath math="A" /> の双対空間 <InlineMath math="A^*" /> は、<InlineMath math="\mu" /> の双対写像を余積とする余代数になる。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1：結合法則は、<InlineMath math="(fg)h" /> と <InlineMath math="f(gh)" /> がともに <InlineMath math="\Delta" /> を2回使って3つの因子に <InlineMath math="f, g, h" /> を作用させたものになることと、余結合法則から従う。<InlineMath math="\varepsilon f = f = f \varepsilon" /> は余単位の条件である。</p>
                <p className="mt-2">第2：<InlineMath math="A" /> が有限次元なら <InlineMath math="(A \otimes A)^* \cong A^* \otimes A^*" />（3-11 多重線形代数学I の Proposition 2.4-1）である。これを使うと <InlineMath math="\mu^* : A^* \to A^* \otimes A^*" /> が得られる。<InlineMath math="\varepsilon(f) = f(1)" /> とすれば、結合法則と単位元の条件の双対が、そのまま余代数の条件になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の2つの主張を、基底を使って具体的に確かめます。</p>

            <ContentBox type="example" title="Example 4.1-3 (双対の計算)">
                <p>有限集合 <InlineMath math="X" /> の余代数の双対は、<InlineMath math="X" /> 上の <InlineMath math="K" /> 値関数全体である。積は</p>
                <BlockMath math="(f g)(x) = f(x) \, g(x)" />
                <p className="mt-2">となり、値ごとの積である。逆に、<InlineMath math="M_2(K)" /> の双対は、行列の成分 <InlineMath math="x_{ij}" /> を基底とする上の例の余代数である。</p>
            </ContentBox>

            <p className="leading-relaxed">第1の主張では有限次元の仮定は不要ですが、第2の主張には必要です。無限次元では <InlineMath math="(A \otimes A)^*" /> が <InlineMath math="A^* \otimes A^*" /> より大きくなり、<InlineMath math="\mu^*" /> の値がテンソル積に収まるとは限らないからです。その意味で、余代数は代数よりも有限的な性質をもちます。</p>

            <ContentBox type="remark" title="分解の構造が現れる場面">
                <p>余積は、組合せ論では「ものを2つに分ける方法をすべて足し合わせる」操作として自然に現れます。例の <InlineMath math="c_n" /> の余積は、長さ <InlineMath math="n" /> の線分を前半と後半に切る切り方の和です。グラフや木を2つの部分に分ける操作からも、同じようにして余代数が作られます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、代数と余代数の構造を同時にもつものを考えます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>余代数は、代数の公理の矢印を逆にした <InlineMath math="\Delta" /> と <InlineMath math="\varepsilon" /> をもつ。</li>
                    <li>スウィードラーの記法で <InlineMath math="\displaystyle \Delta x = \sum x_{(1)} \otimes x_{(2)}" /> と書く。</li>
                    <li>相異なる群的元は一次独立である。</li>
                    <li>余代数の双対は代数、有限次元代数の双対は余代数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
