import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_6_1 } from '../figures/Figures';

export default function QuotientVectorSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">部分空間 <InlineMath math="W" /> の方向の違いを無視して、ベクトル空間 <InlineMath math="V" /> を眺めたいことがあります。本節では、そのための商ベクトル空間を構成します。核と像、次元定理を一段深く理解する道具です。以下、<InlineMath math="V" /> は体 <InlineMath math="K" />（<InlineMath math="\mathbb{R}" /> または <InlineMath math="\mathbb{C}" />）上のベクトル空間、<InlineMath math="W" /> はその部分空間とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商ベクトル空間の構成</h2>
            <p className="leading-relaxed">差が <InlineMath math="W" /> に入る2つのベクトルを、同じものとみなします。</p>

            <ContentBox type="definition" title="Definition 3.6-1 (剰余類と商ベクトル空間)">
                <p><InlineMath math="v - v' \in W" /> のとき <InlineMath math="v \equiv v' \pmod{W}" /> と書く。<InlineMath math="v" /> と合同なベクトル全体の集合は次の形であり、これを <InlineMath math="v" /> の<b>剰余類（coset）</b>という。<InlineMath math="[v]" />、<InlineMath math="\bar{v}" /> とも書く。</p>
                <BlockMath math="v + W = \{ v + w \mid w \in W \}" />
                <p>剰余類全体の集合を <InlineMath math="V/W" /> と書き、<InlineMath math="V" /> の <InlineMath math="W" /> による<b>商ベクトル空間（商空間、quotient space）</b>という。和とスカラー倍を次で定める。</p>
                <BlockMath math="\begin{aligned} [v] + [u] &= [v + u], \\ c [v] &= [c v] \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-1 (平面を直線で割る)">
                <p><InlineMath math="V = \mathbb{R}^2" />、<InlineMath math="W" /> を <InlineMath math="x" /> 軸とする。剰余類 <InlineMath math="(a, b) + W" /> は、高さ <InlineMath math="b" /> の水平な直線である。<InlineMath math="V/W" /> は水平な直線の全体であり、直線の和は高さの和になる。よって <InlineMath math="V/W" /> は <InlineMath math="\mathbb{R}" /> と同じ構造をもつ。</p>
            </ContentBox>

            <Figure label="Figure 3.6-1" caption={<>商ベクトル空間。<InlineMath math="W" /> に平行な直線（剰余類 <InlineMath math="v+W" />）の1本1本が、<InlineMath math="V/W" /> の元である。</>}>
                <Fig3_6_1 />
            </Figure>
            <p className="leading-relaxed">和とスカラー倍は代表元を使って定めたので、代表元の選び方によらないことを確かめる必要があります。</p>

            <ContentBox type="proposition" title="Proposition 3.6-1 (well-defined であること)">
                <p>Definition 3.6-1 の和とスカラー倍は well-defined であり、<InlineMath math="V/W" /> は零元 <InlineMath math="[0] = W" /> をもつベクトル空間になる。写像 <InlineMath math="\pi \colon V \to V/W" />、<InlineMath math="\pi(v) = [v]" /> は全射な線形写像で、<InlineMath math="\mathrm{Ker}\, \pi = W" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[v] = [v']" />、<InlineMath math="[u] = [u']" /> とすると、<InlineMath math="v - v', u - u' \in W" /> である。<InlineMath math="W" /> は部分空間なので <InlineMath math="(v + u) - (v' + u') \in W" />、<InlineMath math="c v - c v' \in W" /> となる。よって演算は代表元によらない。ベクトル空間の公理は、<InlineMath math="V" /> で成り立つ等式の両辺の剰余類をとれば得られる。<InlineMath math="\pi" /> の線形性は演算の定義そのものである。<InlineMath math="\pi(v) = [0]" /> は <InlineMath math="v \in W" /> と同値なので、<InlineMath math="\mathrm{Ker}\, \pi = W" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\pi" /> を<b>自然な射影（標準全射、canonical projection）</b>といいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商空間の次元と準同型定理</h2>
            <p className="leading-relaxed">商空間の基底は、<InlineMath math="W" /> の基底を <InlineMath math="V" /> の基底に延長した残りの部分から作れます。</p>

            <ContentBox type="theorem" title="Theorem 3.6-1 (商空間の次元)">
                <p><InlineMath math="V" /> が有限次元ならば、次が成り立つ。</p>
                <BlockMath math="\dim V/W = \dim V - \dim W" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W" /> の基底 <InlineMath math="w_1, \ldots, w_r" /> を <InlineMath math="V" /> の基底 <InlineMath math="w_1, \ldots, w_r, v_1, \ldots, v_s" /> に延長する。<InlineMath math="[v_1], \ldots, [v_s]" /> が <InlineMath math="V/W" /> の基底であることを示す。</p>
                <p>任意の <InlineMath math="v" /> はこの基底の線形結合で、<InlineMath math="w_i" /> の部分は <InlineMath math="\pi" /> で <InlineMath math="0" /> になるので、<InlineMath math="[v_j]" /> は <InlineMath math="V/W" /> を生成する。<InlineMath math="\displaystyle \sum c_j [v_j] = 0" /> とすると <InlineMath math="\displaystyle \sum c_j v_j \in W" /> であり、<InlineMath math="\displaystyle \sum c_j v_j = \sum d_i w_i" /> と書ける。基底の一次独立性より、すべての <InlineMath math="c_j" /> は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">線形写像は、核で割ることで単射になります。</p>

            <ContentBox type="theorem" title="Theorem 3.6-2 (準同型定理)">
                <p>線形写像 <InlineMath math="f \colon V \to U" /> に対し、<InlineMath math="\bar{f}([v]) = f(v)" /> は well-defined な線形写像であり、次の同型を与える。</p>
                <BlockMath math="V / \mathrm{Ker}\, f \cong \mathrm{Im}\, f" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[v] = [v']" /> ならば <InlineMath math="v - v' \in \mathrm{Ker}\, f" /> なので <InlineMath math="f(v) = f(v')" /> である。線形性は <InlineMath math="f" /> の線形性から従う。像は <InlineMath math="\mathrm{Im}\, f" /> である。<InlineMath math="\bar{f}([v]) = 0" /> ならば <InlineMath math="v \in \mathrm{Ker}\, f" />、すなわち <InlineMath math="[v] = 0" /> なので単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この2つの定理を合わせると、次元定理 <InlineMath math="\dim V = \dim \mathrm{Ker}\, f + \dim \mathrm{Im}\, f" /> が改めて得られます。</p>

            <ContentBox type="example" title="Example 3.6-2 (多項式の商空間)">
                <p><InlineMath math="V" /> を3次以下の実係数多項式の空間、<InlineMath math="f \colon V \to \mathbb{R}^2" /> を <InlineMath math="f(p) = (p(0), p(1))" /> とする。<InlineMath math="f" /> は全射で、核は <InlineMath math="x(x-1)" /> で割り切れる多項式の全体である。よって <InlineMath math="V / \mathrm{Ker}\, f \cong \mathbb{R}^2" /> であり、<InlineMath math="\dim \mathrm{Ker}\, f = 4 - 2 = 2" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商空間に誘導される線形写像</h2>
            <p className="leading-relaxed"><InlineMath math="V" /> の線形変換 <InlineMath math="f" /> が部分空間 <InlineMath math="W" /> を保つとき、商空間にも変換が定まります。</p>

            <ContentBox type="proposition" title="Proposition 3.6-2 (誘導される変換)">
                <p>線形変換 <InlineMath math="f \colon V \to V" /> が <InlineMath math="f(W) \subset W" /> を満たすならば、<InlineMath math="\bar{f}([v]) = [f(v)]" /> は well-defined な線形変換である。<InlineMath math="W" /> の基底を延長した <InlineMath math="V" /> の基底に関して、<InlineMath math="f" /> の表現行列は次のブロック上三角形になる。</p>
                <BlockMath math="\begin{pmatrix} A & B \\ O & D \end{pmatrix}" />
                <p>ここで <InlineMath math="A" /> は <InlineMath math="f" /> の <InlineMath math="W" /> への制限の、<InlineMath math="D" /> は <InlineMath math="\bar{f}" /> の表現行列である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v - v' \in W" /> ならば <InlineMath math="f(v) - f(v') = f(v - v') \in W" /> なので well-defined である。基底 <InlineMath math="w_i, v_j" /> について、<InlineMath math="f(w_i) \in W" /> より左下は <InlineMath math="O" /> である。<InlineMath math="\displaystyle f(v_j) = \sum_i b_{ij} w_i + \sum_k d_{kj} v_k" /> の両辺を <InlineMath math="\pi" /> で写すと <InlineMath math="\displaystyle \bar{f}([v_j]) = \sum_k d_{kj} [v_k]" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この形の行列式を考えると、固有多項式が <InlineMath math="\Phi_f = \Phi_A \Phi_D" /> と分解することがわかります。次元についての帰納法で定理を示すときに、よく使う分解です。</p>

            <ContentBox type="remark" title="直交補空間との違い">
                <p>第8章で扱う内積を先取りして使うと、有限次元の <InlineMath math="V" /> では、<InlineMath math="V/W" /> は <InlineMath math="W" /> の直交補空間 <InlineMath math="W^{\perp}" />（<InlineMath math="W" /> のすべての元と直交するベクトル全体。第8章で定義します）と同型です。しかし直交補空間は内積の取り方に依存します。商空間は内積を使わずに定まり、どんな体の上でも作れます。同じ構成は、群論の剰余群、環論の剰余環や剰余加群にも現れます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="V/W" /> は、差が <InlineMath math="W" /> に入るベクトルを同一視した空間である。</li>
                    <li><InlineMath math="\dim V/W = \dim V - \dim W" /> である。</li>
                    <li>線形写像 <InlineMath math="f" /> について <InlineMath math="V / \mathrm{Ker}\, f \cong \mathrm{Im}\, f" /> が成り立つ。</li>
                    <li><InlineMath math="W" /> を保つ変換は商空間の変換を定め、表現行列はブロック上三角になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
