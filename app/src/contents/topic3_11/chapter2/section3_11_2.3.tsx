import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConstructionOfTensorProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §2.2 ではテンソル積を普遍性で定義し、数ベクトル空間については行列の空間として実現しました。この節では、基底を使わずに任意のベクトル空間のテンソル積を構成します。方針は「<InlineMath math="v \otimes w" /> という記号を自由に足し合わせた巨大な空間を作り、双線形性が成り立つように割る」というものです。構成ののち、基底と次元、純粋テンソルの性質、テンソル積の基本的な同型と線形写像のテンソル積を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自由ベクトル空間</h2>

            <p className="leading-relaxed">
                集合 <InlineMath math="S" /> の元をそのまま基底とするベクトル空間を作ります。<InlineMath math="S" /> がもともとベクトル空間であっても、その演算は忘れて、元を単なる「記号」として扱います。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (自由ベクトル空間)">
                <p>集合 <InlineMath math="S" /> に対し、有限個の点を除いて値が <InlineMath math="0" /> である関数 <InlineMath math="c : S \to K" /> の全体を <InlineMath math="F(S)" /> と書き、<InlineMath math="S" /> 上の<b>自由ベクトル空間（free vector space）</b>という。和とスカラー倍は値ごとに定める。<InlineMath math="s \in S" /> で値 <InlineMath math="1" />、他で <InlineMath math="0" /> をとる関数を <InlineMath math="\delta_s" /> と書くと、<InlineMath math="F(S)" /> の元は有限和 <InlineMath math="\displaystyle \sum_{s} c(s)\, \delta_s" /> として一意に表され、<InlineMath math="\{\delta_s\}_{s \in S}" /> は <InlineMath math="F(S)" /> の基底である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (自由ベクトル空間の例)">
                <p>(1) <InlineMath math="S = \{a, b, c\}" /> なら <InlineMath math="F(S)" /> は <InlineMath math="\delta_a, \delta_b, \delta_c" /> を基底とする <InlineMath math="3" /> 次元空間で、<InlineMath math="K^3" /> と同型である。</p>
                <p className="mt-2">(2) <InlineMath math="S = \mathbb{R}^2" /> とすると、<InlineMath math="F(\mathbb{R}^2)" /> は <InlineMath math="\mathbb{R}^2" /> の各点を基底とする無限次元空間である。<InlineMath math="\mathbb{R}^2" /> の和とは無関係なので、たとえば</p>
                <BlockMath math="\delta_{(1, 0)} + \delta_{(1, 0)} = 2\delta_{(1, 0)} \neq \delta_{(2, 0)}" />
                <p>である（左辺は点 <InlineMath math="(1, 0)" /> で値 <InlineMath math="2" />、右辺は点 <InlineMath math="(2, 0)" /> で値 <InlineMath math="1" /> の関数）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                自由ベクトル空間は、集合からの写像を線形写像に延長する性質をもちます。これはテンソル積の普遍性の「集合版」です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (自由ベクトル空間の普遍性)">
                <p>任意の写像 <InlineMath math="g : S \to U" />（<InlineMath math="U" /> はベクトル空間）に対し、</p>
                <BlockMath math="\tilde{g}(\delta_s) = g(s) \qquad (s \in S)" />
                <p>を満たす線形写像 <InlineMath math="\tilde{g} : F(S) \to U" /> がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{\delta_s\}" /> は <InlineMath math="F(S)" /> の基底なので、<InlineMath math="\displaystyle \tilde{g}\Bigl(\sum_s c(s)\delta_s\Bigr) = \sum_s c(s) g(s)" /> と定めれば線形写像になり（和は有限和）、条件を満たす。線形写像は基底での値で決まるので一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商空間としての構成</h2>

            <p className="leading-relaxed">
                <InlineMath math="F(V \times W)" /> では <InlineMath math="\delta_{(v, w)}" /> どうしの間に何の関係もありません。双線形性に対応する元を <InlineMath math="0" /> とみなすように商空間をとります。商空間（商加群）は 3-9 環論 の Proposition 10.2-2 で扱ったもので、ベクトル空間は体上の加群なので同じ構成が使えます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-2 (テンソル積の構成)">
                <p><InlineMath math="F(V \times W)" /> の中で、<InlineMath math="v, v' \in V" />、<InlineMath math="w, w' \in W" />、<InlineMath math="a \in K" /> にわたる次の形の元全体で張られる部分空間を <InlineMath math="R" /> とする。</p>
                <BlockMath math="\begin{aligned} &\delta_{(v + v', w)} - \delta_{(v, w)} - \delta_{(v', w)}, \\ &\delta_{(v, w + w')} - \delta_{(v, w)} - \delta_{(v, w')}, \\ &\delta_{(av, w)} - a\,\delta_{(v, w)}, \\ &\delta_{(v, aw)} - a\,\delta_{(v, w)} \end{aligned}" />
                <p>商空間 <InlineMath math="F(V \times W)/R" /> を <InlineMath math="V \otimes W" /> と書き、<InlineMath math="\delta_{(v, w)}" /> の剰余類を <InlineMath math="v \otimes w" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (関係式からの計算)">
                <p>(1) <InlineMath math="\delta_{(2v, w)} - 2\delta_{(v, w)} \in R" /> と <InlineMath math="\delta_{(v, 2w)} - 2\delta_{(v, w)} \in R" /> より、剰余類をとると</p>
                <BlockMath math="(2v) \otimes w = 2(v \otimes w) = v \otimes (2w)" />
                <p>である。スカラーはテンソルのどちらの因子に移してもよい。</p>
                <p className="mt-2">(2) <InlineMath math="a = 0" /> として <InlineMath math="\delta_{(v, 0 \cdot w)} - 0 \cdot \delta_{(v, w)} = \delta_{(v, 0)} \in R" /> なので、<InlineMath math="v \otimes 0 = 0" /> である。<InlineMath math="F(V \times W)" /> の中では <InlineMath math="\delta_{(v, 0)} \neq 0" /> だが、商空間では <InlineMath math="0" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この構成が実際にテンソル積の普遍性を満たすことを示します。これにより、任意のベクトル空間についてテンソル積が存在することがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (構成の正当性)">
                <p>Definition 2.3-2 の <InlineMath math="V \otimes W" /> と写像 <InlineMath math="\otimes : (v, w) \mapsto v \otimes w" /> の組は、Definition 2.2-1 の普遍性を満たす。したがってテンソル積は常に存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi : F(V \times W) \to V \otimes W" /> を商空間への射影とする。<InlineMath math="\otimes" /> の双線形性：たとえば</p>
                <BlockMath math="\begin{aligned} &(v + v') \otimes w - v \otimes w - v' \otimes w \\ &\quad = \pi\bigl(\delta_{(v + v', w)} - \delta_{(v, w)} - \delta_{(v', w)}\bigr) = 0 \end{aligned}" />
                <p>であり、他の <InlineMath math="3" /> 種類の関係式も同様に <InlineMath math="R" /> の元の像が <InlineMath math="0" /> であることから従う。</p>
                <p className="mt-2">存在：双線形写像 <InlineMath math="f : V \times W \to U" /> に対し、Proposition 2.3-1 で <InlineMath math="g(\delta_{(v, w)}) = f(v, w)" /> を満たす線形写像 <InlineMath math="g : F(V \times W) \to U" /> をとる。<InlineMath math="f" /> の双線形性より、<InlineMath math="g" /> は <InlineMath math="R" /> の生成元をすべて <InlineMath math="0" /> に送る。たとえば</p>
                <BlockMath math="\begin{aligned} &g\bigl(\delta_{(v + v', w)} - \delta_{(v, w)} - \delta_{(v', w)}\bigr) \\ &\quad = f(v + v', w) - f(v, w) - f(v', w) = 0 \end{aligned}" />
                <p>である。よって <InlineMath math="R \subset \ker g" /> であり、<InlineMath math="\tilde{f}(x + R) = g(x)" /> は代表元の取り方によらない（<InlineMath math="x - x' \in R" /> なら <InlineMath math="g(x) = g(x')" />）。<InlineMath math="\tilde{f}" /> は線形で、<InlineMath math="\tilde{f}(v \otimes w) = g(\delta_{(v, w)}) = f(v, w)" /> を満たす。</p>
                <p className="mt-2">一意性：<InlineMath math="\{\delta_{(v, w)}\}" /> は <InlineMath math="F(V \times W)" /> を張るので、その像である純粋テンソル全体は <InlineMath math="V \otimes W" /> を張る。条件を満たす線形写像は純粋テンソル上の値が <InlineMath math="f(v, w)" /> と決まっているので、一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="F(V \times W)" /> は（<InlineMath math="K" /> が無限体なら）非可算次元にもなる巨大な空間ですが、割った結果の <InlineMath math="V \otimes W" /> は有限次元になります。そのことは次の小節で基底を求めて確かめます。
            </p>

            <ContentBox type="remark" title="多重テンソル積の存在">
                <p><InlineMath math="F(V_1 \times \cdots \times V_n)" /> を、各変数についての和とスカラー倍の関係式で張られる部分空間で割れば、同じ議論で <InlineMath math="n" /> 重線形写像に対する普遍性をもつ空間、すなわち多重テンソル積 <InlineMath math="V_1 \otimes \cdots \otimes V_n" />（Definition 2.2-2）が得られます。また Proposition 2.3-3 で見るように、<InlineMath math="(V_1 \otimes V_2) \otimes V_3" /> のように <InlineMath math="2" /> 個ずつテンソル積をとって作ることもできます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底と次元</h2>

            <p className="leading-relaxed">
                テンソル積の基底は、<InlineMath math="V" /> と <InlineMath math="W" /> の基底から作れます。一次独立性の証明には、普遍性を使って「係数を読み出す線形形式」を作ります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (テンソル積の基底)">
                <p><InlineMath math="e_1, \ldots, e_m" /> を <InlineMath math="V" /> の基底、<InlineMath math="f_1, \ldots, f_n" /> を <InlineMath math="W" /> の基底とする。このとき <InlineMath math="mn" /> 個の元</p>
                <BlockMath math="e_i \otimes f_j \qquad (1 \leq i \leq m,\ 1 \leq j \leq n)" />
                <p>は <InlineMath math="V \otimes W" /> の基底である。特に <InlineMath math="\dim(V \otimes W) = \dim V \cdot \dim W" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>生成性：<InlineMath math="\displaystyle v = \sum_i a_i e_i" />、<InlineMath math="\displaystyle w = \sum_j b_j f_j" /> とすると、<InlineMath math="\otimes" /> の双線形性より</p>
                <BlockMath math="v \otimes w = \sum_{i, j} a_i b_j\, e_i \otimes f_j" />
                <p>である。<InlineMath math="V \otimes W" /> は純粋テンソルで張られる（Proposition 2.2-2）ので、<InlineMath math="e_i \otimes f_j" /> 全体で張られる。</p>
                <p className="mt-2">一次独立性：双対基底 <InlineMath math="e^k" />、<InlineMath math="f^l" /> を用いて、双線形形式 <InlineMath math="b_{kl}(v, w) = e^k(v)\, f^l(w)" /> を考える。普遍性から <InlineMath math="\beta_{kl}(v \otimes w) = e^k(v) f^l(w)" /> を満たす線形形式 <InlineMath math="\beta_{kl}" /> が得られ、<InlineMath math="\beta_{kl}(e_i \otimes f_j) = \delta^k_i \delta^l_j" /> である。<InlineMath math="\displaystyle \sum_{i, j} c_{ij}\, e_i \otimes f_j = 0" /> に <InlineMath math="\beta_{kl}" /> を施すと <InlineMath math="c_{kl} = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明は普遍性だけを使っているので、この結果はテンソル積の構成の仕方によりません。純粋テンソルを基底で展開した係数は、Proposition 2.2-1 の行列 <InlineMath math="xy^{\mathsf{T}}" /> の成分と同じ形をしています。
            </p>

            <ContentBox type="example" title="Example 2.3-3 (基底での展開)">
                <p><InlineMath math="\mathbb{R}^2 \otimes \mathbb{R}^3" /> の基底は <InlineMath math="e_i \otimes f_j" />（<InlineMath math="i = 1, 2" />、<InlineMath math="j = 1, 2, 3" />）の <InlineMath math="6" /> 個である。双線形性で展開すると</p>
                <BlockMath math="\begin{aligned} &(e_1 + 2e_2) \otimes (f_1 - f_3) \\ &\quad = e_1 \otimes f_1 - e_1 \otimes f_3 \\ &\qquad + 2e_2 \otimes f_1 - 2e_2 \otimes f_3 \end{aligned}" />
                <p>となる。係数 <InlineMath math="c_{ij}" /> を行列に並べると</p>
                <BlockMath math="\begin{pmatrix} 1 & 0 & -1 \\ 2 & 0 & -2 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}(1, 0, -1)" />
                <p>で、<InlineMath math="v" /> の成分と <InlineMath math="w" /> の成分の積 <InlineMath math="a_i b_j" /> になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.3-2 で <InlineMath math="v \otimes 0 = 0" /> を見ました。逆に純粋テンソルが <InlineMath math="0" /> になるのはその場合に限ります。より一般に、次が成り立ちます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 2.3-2 (純粋テンソルが <InlineMath math="0" /> になる条件)</span>}>
                <p><InlineMath math="w_1, \ldots, w_r \in W" /> が一次独立ならば、<InlineMath math="v_1, \ldots, v_r \in V" /> について</p>
                <BlockMath math="\sum_{j=1}^r v_j \otimes w_j = 0 \iff v_1 = \cdots = v_r = 0" />
                <p>が成り立つ。特に、<InlineMath math="v \otimes w = 0" /> であることと、<InlineMath math="v = 0" /> または <InlineMath math="w = 0" /> であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Leftarrow" /> は <InlineMath math="0 \otimes w = 0" />（Example 2.3-2 と同様）から従う。<InlineMath math="\Rightarrow" /> を示す。<InlineMath math="w_1, \ldots, w_r" /> を <InlineMath math="W" /> の基底 <InlineMath math="f_1 = w_1, \ldots, f_r = w_r, f_{r+1}, \ldots, f_n" /> に延長し、<InlineMath math="V" /> の基底 <InlineMath math="e_i" /> で <InlineMath math="\displaystyle v_j = \sum_i a_{ij} e_i" /> と書く。すると</p>
                <BlockMath math="0 = \sum_{j=1}^r v_j \otimes f_j = \sum_{i} \sum_{j=1}^r a_{ij}\, e_i \otimes f_j" />
                <p>であり、Theorem 2.3-2 より <InlineMath math="e_i \otimes f_j" /> は一次独立なので、すべての <InlineMath math="a_{ij} = 0" />、すなわち <InlineMath math="v_j = 0" /> である。後半は、<InlineMath math="w \neq 0" /> なら <InlineMath math="\{w\}" /> が一次独立なので、前半から <InlineMath math="v = 0" /> となることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §2.2 では行列の階数を使って純粋でない元を見つけました（Example 2.2-2）。基底の言葉でも、同じことを直接確かめられます。
            </p>

            <ContentBox type="example" title="Example 2.3-4 (純粋でないテンソル)">
                <p><InlineMath math="T = e_1 \otimes f_1 + e_2 \otimes f_2 \in K^2 \otimes K^2" /> が純粋テンソル <InlineMath math="v \otimes w" /> に等しいと仮定する。<InlineMath math="\displaystyle v \otimes w = \sum_{i, j} v_i w_j\, e_i \otimes f_j" /> と Theorem 2.3-2 の一次独立性から、係数を比べて</p>
                <BlockMath math="v_1 w_1 = 1, \quad v_2 w_2 = 1, \quad v_1 w_2 = 0" />
                <p>である。第 1 式から <InlineMath math="v_1 \neq 0" /> なので、第 3 式から <InlineMath math="w_2 = 0" /> となり、第 2 式に矛盾する。よって <InlineMath math="T" /> は純粋テンソルではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本的な同型と線形写像のテンソル積</h2>

            <p className="leading-relaxed">
                テンソル積は、数の積のように交換法則・結合法則・単位元に相当する性質を「同型の意味で」満たします。これらの同型はすべて普遍性から作られ、基底によりません。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-3 (テンソル積の自然な同型)">
                <p>ベクトル空間 <InlineMath math="U, V, W" /> について、次の線形同型がある。</p>
                <p className="mt-2">(1) <InlineMath math="V \otimes W \cong W \otimes V" />、<InlineMath math="v \otimes w \mapsto w \otimes v" />。</p>
                <p className="mt-2">(2) <InlineMath math="(u \otimes v) \otimes w \mapsto u \otimes v \otimes w \mapsto u \otimes (v \otimes w)" /> により</p>
                <BlockMath math="(U \otimes V) \otimes W \cong U \otimes V \otimes W \cong U \otimes (V \otimes W)" />
                <p className="mt-2">(3) <InlineMath math="K \otimes V \cong V" />、<InlineMath math="a \otimes v \mapsto av" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(v, w) \mapsto w \otimes v" /> は双線形なので、普遍性から <InlineMath math="s(v \otimes w) = w \otimes v" /> となる線形写像 <InlineMath math="s : V \otimes W \to W \otimes V" /> がある。同様に <InlineMath math="t(w \otimes v) = v \otimes w" /> となる <InlineMath math="t" /> がある。<InlineMath math="t \circ s" /> は純粋テンソルを動かさず、純粋テンソルは <InlineMath math="V \otimes W" /> を張るので <InlineMath math="t \circ s = \mathrm{id}" /> である。<InlineMath math="s \circ t = \mathrm{id}" /> も同様である。</p>
                <p className="mt-2">(2) <InlineMath math="T = (U \otimes V) \otimes W" /> と <InlineMath math="3" /> 重線形写像 <InlineMath math="(u, v, w) \mapsto (u \otimes v) \otimes w" /> の組が <InlineMath math="3" /> 重線形写像に対する普遍性をもつことを示せば、Definition 2.2-2 の一意性から最初の同型が得られる（2 番目も同様）。<InlineMath math="3" /> 重線形写像 <InlineMath math="f : U \times V \times W \to X" /> をとる。<InlineMath math="w" /> を固定すると <InlineMath math="(u, v) \mapsto f(u, v, w)" /> は双線形なので、<InlineMath math="f_w(u \otimes v) = f(u, v, w)" /> となる線形写像 <InlineMath math="f_w : U \otimes V \to X" /> がある。<InlineMath math="f_{aw + bw'}" /> と <InlineMath math="af_w + bf_{w'}" /> は純粋テンソル上で一致するので等しく、<InlineMath math="(x, w) \mapsto f_w(x)" /> は <InlineMath math="(U \otimes V) \times W" /> 上の双線形写像である。普遍性から <InlineMath math="F((u \otimes v) \otimes w) = f(u, v, w)" /> を満たす線形写像 <InlineMath math="F : T \to X" /> が得られる。<InlineMath math="(u \otimes v) \otimes w" /> の形の元は <InlineMath math="T" /> を張るので <InlineMath math="F" /> は一意である。</p>
                <p className="mt-2">(3) <InlineMath math="(a, v) \mapsto av" /> は双線形なので <InlineMath math="m(a \otimes v) = av" /> となる線形写像 <InlineMath math="m" /> がある。<InlineMath math="n(v) = 1 \otimes v" /> とおくと <InlineMath math="m(n(v)) = v" />、<InlineMath math="n(m(a \otimes v)) = 1 \otimes av = a \otimes v" /> なので、<InlineMath math="m" /> と <InlineMath math="n" /> は互いに逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) により、以後は括弧を省いて <InlineMath math="U \otimes V \otimes W" /> と書きます。次に、線形写像どうしのテンソル積を定めます。これは §3.3 の置換の作用や §4.3 の行列式の定義で使います。
            </p>

            <ContentBox type="definition" title="Definition 2.3-3 (線形写像のテンソル積)">
                <p>線形写像 <InlineMath math="f : V \to V'" />、<InlineMath math="g : W \to W'" /> に対し、双線形写像 <InlineMath math="(v, w) \mapsto f(v) \otimes g(w)" /> から普遍性で得られる線形写像</p>
                <BlockMath math="f \otimes g : V \otimes W \to V' \otimes W'" />
                <p>を <InlineMath math="f" /> と <InlineMath math="g" /> の<b>テンソル積</b>という。<InlineMath math="(f \otimes g)(v \otimes w) = f(v) \otimes g(w)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-5 (クロネッカー積)">
                <p><InlineMath math="f, g : K^2 \to K^2" /> の表現行列をそれぞれ</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" />
                <p>とする。基底を <InlineMath math="e_1 \otimes f_1, e_1 \otimes f_2, e_2 \otimes f_1, e_2 \otimes f_2" /> の順に並べる。たとえば</p>
                <BlockMath math="\begin{aligned} (f \otimes g)(e_2 \otimes f_1) &= (2e_1 + e_2) \otimes f_2 \\ &= 2e_1 \otimes f_2 + e_2 \otimes f_2 \end{aligned}" />
                <p>なので、第 3 列は <InlineMath math="(0, 2, 0, 1)^{\mathsf{T}}" /> である。他の列も同様に計算すると、<InlineMath math="f \otimes g" /> の表現行列は</p>
                <BlockMath math="A \otimes B = \begin{pmatrix} 1 \cdot B & 2B \\ 0 \cdot B & 1 \cdot B \end{pmatrix} = \begin{pmatrix} 0 & 1 & 0 & 2 \\ 1 & 0 & 2 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}" />
                <p>となる。このように <InlineMath math="a_{ij}B" /> をブロックとして並べた行列を<b>クロネッカー積（Kronecker product）</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">
                テンソル積は数学の内部だけでなく、物理学でも本質的な役割を果たします。
            </p>

            <ContentBox type="remark" title="量子力学との関係">
                <p>量子力学では、<InlineMath math="2" /> つの系を合わせた複合系の状態空間は、それぞれの状態空間のテンソル積 <InlineMath math="V \otimes W" /> で表されます。純粋テンソル <InlineMath math="v \otimes w" /> は「各系がそれぞれ状態 <InlineMath math="v" />、<InlineMath math="w" /> にある」状態で、Example 2.3-4 のような純粋でないテンソルは、個々の系の状態に分解できない<b>もつれた状態（エンタングルメント）</b>にあたります。直積 <InlineMath math="V \times W" />（次元 <InlineMath math="m + n" />）ではなくテンソル積（次元 <InlineMath math="mn" />）が現れることが、量子計算で扱える状態の数が粒子数について指数的に増える理由です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「テンソル積の構成」の内容を、次にまとめます。続く §2.4 では「内積と縮約（導入）」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自由ベクトル空間 <InlineMath math="F(S)" /> は <InlineMath math="S" /> の元を基底とする空間で、集合からの写像を線形写像に延長する。</li>
                    <li><InlineMath math="V \otimes W = F(V \times W)/R" />（<InlineMath math="R" /> は双線形性の関係式で張られる）はテンソル積の普遍性を満たし、テンソル積は常に存在する。</li>
                    <li><InlineMath math="e_i \otimes f_j" /> は基底で、<InlineMath math="\dim(V \otimes W) = \dim V \cdot \dim W" />。</li>
                    <li><InlineMath math="w_j" /> が一次独立なら <InlineMath math="\displaystyle \sum_j v_j \otimes w_j = 0" /> は全 <InlineMath math="v_j = 0" /> を意味し、<InlineMath math="v \otimes w = 0 \iff v = 0" /> または <InlineMath math="w = 0" />。</li>
                    <li>交換・結合・単位の自然な同型があり、線形写像のテンソル積 <InlineMath math="f \otimes g" /> の表現行列はクロネッカー積である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
