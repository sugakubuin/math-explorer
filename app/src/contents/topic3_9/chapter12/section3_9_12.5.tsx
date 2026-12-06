import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MaschkeTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                有限群の表現は、群環とよばれる多元環の上の加群として扱えます。この節では群環を定義し、体の標数が群の位数を割らなければ群環が半単純環になるというマシュケの定理を証明します。これとアルティン＝ウェダーバーンの定理を組み合わせると、複素数体上の群環の構造が決まり、表現論への道が開けます。<InlineMath math="G" /> は有限群、<InlineMath math="k" /> は体とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">群環と表現</h2>

            <p className="leading-relaxed">
                群の元を基底とするベクトル空間に、群の積を延長した積を入れます。
            </p>

            <ContentBox type="definition" title="Definition 12.5-1 (群環)">
                <p><InlineMath math="G" /> の元を基底とする <InlineMath math="k" />-ベクトル空間を <InlineMath math="k[G]" /> とし、その元を <InlineMath math="\displaystyle \sum_{g \in G} a_g g" />（<InlineMath math="a_g \in k" />）と書く。積を</p>
                <BlockMath math="\Big(\sum_{g} a_g g\Big)\Big(\sum_{h} b_h h\Big) = \sum_{g, h} a_g b_h \, gh" />
                <p>で定めると、<InlineMath math="k[G]" /> は単位元 <InlineMath math="1 = e" />（<InlineMath math="e" /> は <InlineMath math="G" /> の単位元）をもつ <InlineMath math="|G|" /> 次元の <InlineMath math="k" />-多元環になる。これを <InlineMath math="G" /> の<b>群環</b>（group ring、group algebra）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 12.5-1 (<InlineMath math="k[\mathbb{Z}/2\mathbb{Z}] \cong k \times k" />)</span>}>
                <p><InlineMath math="G = \{1, g\}" />（<InlineMath math="g^2 = 1" />）とし、<InlineMath math="k" /> の標数は <InlineMath math="2" /> でないとする。<InlineMath math="e_{\pm} = (1 \pm g)/2" /> とおくと</p>
                <BlockMath math="\begin{aligned} e_+^2 &= (1 + 2g + g^2)/4 = e_+ \\ e_+ e_- &= (1 - g^2)/4 = 0 \end{aligned}" />
                <p>であり、同様に <InlineMath math="e_-^2 = e_-" />、また <InlineMath math="e_+ + e_- = 1" /> である。<InlineMath math="k[G]" /> は可換なので <InlineMath math="k[G] = ke_+ \times ke_-" /> と分解し、<InlineMath math="a + bg \mapsto (a + b, a - b)" /> が同型 <InlineMath math="k[G] \cong k \times k" /> を与える（<InlineMath math="g" /> に <InlineMath math="\pm 1" /> を代入する写像の組）。標数が <InlineMath math="2" /> でないので逆写像 <InlineMath math="(s, t) \mapsto ((s + t) + (s - t)g)/2" /> がある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                群環上の加群は、群の表現と同じものです。<InlineMath math="k" />-ベクトル空間 <InlineMath math="V" /> の可逆な線形変換全体のなす群を <InlineMath math="GL(V)" /> と書き、群準同型 <InlineMath math="\rho : G \to GL(V)" /> を <InlineMath math="G" /> の <InlineMath math="k" /> 上の<b>表現</b>といいます。
            </p>

            <ContentBox type="proposition" title="Proposition 12.5-1 (群環上の加群と表現)">
                <p><InlineMath math="k[G]" />-加群 <InlineMath math="V" /> に対し <InlineMath math="\rho(g)(v) = gv" /> と定めると表現 <InlineMath math="\rho : G \to GL(V)" /> が得られ、逆に表現 <InlineMath math="\rho" /> に対し <InlineMath math="\displaystyle (\sum_g a_g g)v = \sum_g a_g \rho(g)(v)" /> と定めると <InlineMath math="k[G]" />-加群が得られる。これらの対応は互いに逆であり、部分加群は <InlineMath math="G" />-不変部分空間（すべての <InlineMath math="\rho(g)" /> で保たれる部分空間）に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> が <InlineMath math="k[G]" />-加群なら、<InlineMath math="k \subset k[G]" /> の作用で <InlineMath math="k" />-ベクトル空間であり、<InlineMath math="\rho(g)" /> は <InlineMath math="k" />-線形である。公理 <InlineMath math="(gh)v = g(hv)" /> より <InlineMath math="\rho(gh) = \rho(g)\rho(h)" />、<InlineMath math="\rho(1) = \mathrm{id}" /> なので <InlineMath math="\rho(g)" /> は逆 <InlineMath math="\rho(g^{-1})" /> をもち、<InlineMath math="\rho" /> は群準同型である。逆に表現 <InlineMath math="\rho" /> から定めた作用は、<InlineMath math="g \mapsto \rho(g)" /> を線形に延長した <InlineMath math="k[G] \to \mathrm{End}_k(V)" /> による作用であり、この写像は基底の積 <InlineMath math="gh" /> を <InlineMath math="\rho(g)\rho(h)" /> に写すので、双線形性から多元環の準同型である。よって加群の公理を満たす。2 つの対応が互いに逆であることと部分加群についての主張は、定義から直ちに従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                対称群の置換表現で、不変部分空間を調べてみます。
            </p>

            <ContentBox type="example" title={<span>Example 12.5-2 (<InlineMath math="S_3" /> の置換表現)</span>}>
                <p><InlineMath math="S_3" /> は <InlineMath math="\sigma e_i = e_{\sigma(i)}" /> によって <InlineMath math="k^3" /> に作用し、<InlineMath math="k^3" /> は <InlineMath math="k[S_3]" />-加群になる。座標の置換で変わらない部分空間として</p>
                <BlockMath math="\begin{aligned} U &= k(1, 1, 1) \\ W &= \{x \mid x_1 + x_2 + x_3 = 0\} \end{aligned}" />
                <p>がある。<InlineMath math="k" /> の標数が <InlineMath math="3" /> でなければ、<InlineMath math="(c, c, c) \in W" /> は <InlineMath math="3c = 0" />、すなわち <InlineMath math="c = 0" /> を意味するので <InlineMath math="U \cap W = 0" /> であり、次元 <InlineMath math="1 + 2 = 3" /> から <InlineMath math="k^3 = U \oplus W" /> である。標数が <InlineMath math="3" /> なら <InlineMath math="1 + 1 + 1 = 0" /> より <InlineMath math="U \subset W" /> となり、この分解は成り立たない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マシュケの定理</h2>

            <p className="leading-relaxed">
                Example 12.5-2 で見たように、不変部分空間が不変な補空間をもつかどうかは標数に依存します。標数が群の位数を割らなければ、射影を群全体で平均することで不変な補空間が作れます。
            </p>

            <ContentBox type="theorem" title="Theorem 12.5-1 (マシュケの定理)">
                <p><InlineMath math="k" /> の標数が <InlineMath math="|G|" /> を割らないならば、群環 <InlineMath math="k[G]" /> は半単純環である。したがって <InlineMath math="G" /> の <InlineMath math="k" /> 上の表現は、既約表現（<InlineMath math="0" /> と自分以外に不変部分空間をもたない表現）の直和に分解する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> を <InlineMath math="k[G]" />-加群、<InlineMath math="W" /> を部分加群とし、<InlineMath math="W" /> が直和因子であることを示す。ベクトル空間として補空間をとり、<InlineMath math="\pi|_W = \mathrm{id}_W" /> となる <InlineMath math="k" />-線形写像 <InlineMath math="\pi : V \to W" /> を選ぶ。仮定より <InlineMath math="|G|" /> は <InlineMath math="k" /> で可逆なので、</p>
                <BlockMath math="\pi' = \frac{1}{|G|} \sum_{g \in G} g \circ \pi \circ g^{-1}" />
                <p>とおける。<InlineMath math="W" /> は <InlineMath math="G" /> で保たれるので <InlineMath math="\pi'(V) \subset W" /> であり、<InlineMath math="w \in W" /> なら <InlineMath math="g^{-1}w \in W" /> より <InlineMath math="\displaystyle \pi'(w) = \frac{1}{|G|}\sum_g g g^{-1} w = w" /> である。<InlineMath math="h \in G" /> について、<InlineMath math="g' = hg" /> と置き換えると</p>
                <BlockMath math="h \pi' h^{-1} = \frac{1}{|G|} \sum_{g} (hg) \pi (hg)^{-1} = \pi'" />
                <p>なので <InlineMath math="\pi'" /> は <InlineMath math="k[G]" />-加群の準同型である。よって <InlineMath math="L = \ker \pi'" /> は部分加群で、<InlineMath math="v = \pi'(v) + (v - \pi'(v))" /> と <InlineMath math="W \cap L = 0" />（<InlineMath math="w \in L" /> なら <InlineMath math="w = \pi'(w) = 0" />）から <InlineMath math="V = W \oplus L" /> である。</p>
                <p className="mt-2">Theorem 12.1-1 より任意の <InlineMath math="k[G]" />-加群は半単純であり、特に左正則加群 <InlineMath math="k[G]" /> も半単純なので、<InlineMath math="k[G]" /> は半単純環である。後半は Proposition 12.5-1 による言い換えである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                標数が位数を割る場合には、定理の結論は成り立ちません。
            </p>

            <ContentBox type="example" title={<span>Example 12.5-3 (<InlineMath math="\mathbb{F}_2[\mathbb{Z}/2\mathbb{Z}]" /> は半単純でない)</span>}>
                <p><InlineMath math="R = \mathbb{F}_2[G]" />、<InlineMath math="G = \{1, g\}" /> とし、<InlineMath math="N = \mathbb{F}_2(1 + g) = \{0, 1 + g\}" /> とおく。<InlineMath math="g(1 + g) = g + 1" /> なので <InlineMath math="N" /> は部分加群である。<InlineMath math="R" /> の 1 次元部分加群を <InlineMath math="\mathbb{F}_2 v" />（<InlineMath math="v = a + bg \neq 0" />）とすると、<InlineMath math="g" /> は可逆なので <InlineMath math="gv = v" /> でなければならず、<InlineMath math="gv = b + ag" /> より <InlineMath math="a = b" />、すなわち <InlineMath math="v = 1 + g" /> である。よって 1 次元部分加群は <InlineMath math="N" /> だけで、<InlineMath math="N" /> の補加群（1 次元で <InlineMath math="N" /> と異なるもの）は存在しない。<InlineMath math="R" /> は半単純でなく、標数 <InlineMath math="2" /> が <InlineMath math="|G| = 2" /> を割るのでマシュケの定理の仮定を満たさない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                複素数体上では、マシュケの定理とアルティン＝ウェダーバーンの定理から群環の構造が決まります。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 12.5-1 (<InlineMath math="\mathbb{C}[G]" /> の構造)</span>}>
                <p>有限群 <InlineMath math="G" /> について、正の整数 <InlineMath math="n_1, \ldots, n_s" /> で</p>
                <BlockMath math="\mathbb{C}[G] \cong M_{n_1}(\mathbb{C}) \times \cdots \times M_{n_s}(\mathbb{C})" />
                <p>となるものがあり、<InlineMath math="n_1^2 + \cdots + n_s^2 = |G|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{C}" /> の標数は <InlineMath math="0" /> なので、マシュケの定理より <InlineMath math="\mathbb{C}[G]" /> は半単純環であり、Theorem 12.2-1 より <InlineMath math="\displaystyle \mathbb{C}[G] \cong \prod_l M_{n_l}(D_l)" /> となる。<InlineMath math="\mathbb{C}" /> は <InlineMath math="\mathbb{C}[G]" /> の中心に含まれ、その像は各因子の中心、すなわち <InlineMath math="D_l" /> の中心のスカラー行列に含まれる。よって <InlineMath math="D_l" /> は中心に <InlineMath math="\mathbb{C}" /> を含む有限次元の斜体であり、Proposition 12.4-1 より <InlineMath math="D_l = \mathbb{C}" /> である。両辺の <InlineMath math="\mathbb{C}" /> 上の次元を比べて <InlineMath math="\displaystyle |G| = \sum_l n_l^2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="S_3" /> について、分解を具体的に決定します。
            </p>

            <ContentBox type="example" title={<span>Example 12.5-4 (<InlineMath math="S_3" /> で <InlineMath math="6 = 1 + 1 + 4" />)</span>}>
                <p><InlineMath math="n_l = 1" /> の因子 <InlineMath math="M_1(\mathbb{C}) = \mathbb{C}" /> への射影は、多元環の準同型 <InlineMath math="\mathbb{C}[G] \to \mathbb{C}" /> であり、Proposition 12.5-1 より群準同型 <InlineMath math="G \to \mathbb{C}^\times" />（1 次元表現）に対応する。逆に多元環の準同型 <InlineMath math="\displaystyle \prod_l M_{n_l}(\mathbb{C}) \to \mathbb{C}" /> は、<InlineMath math="n_l \geq 2" /> の因子（単純環で次元が 1 より大きい）を <InlineMath math="0" /> に写し、ちょうど 1 つの <InlineMath math="n_l = 1" /> の因子への射影になる。よって <InlineMath math="n_l = 1" /> の因子の個数は、群準同型 <InlineMath math="G \to \mathbb{C}^\times" /> の個数に等しい。</p>
                <p className="mt-2"><InlineMath math="G = S_3" /> では、<InlineMath math="\mathbb{C}^\times" /> は可換なので準同型は交換子群 <InlineMath math="A_3" /> を <InlineMath math="1" /> に写し、<InlineMath math="S_3/A_3 \cong \mathbb{Z}/2\mathbb{Z}" /> からの準同型として自明表現と符号 <InlineMath math="\mathrm{sgn}" /> の 2 個である。よって <InlineMath math="n_l = 1" /> は 2 個で、残りは <InlineMath math="\sum n_l^2 = 6 - 2 = 4" />（<InlineMath math="n_l \geq 2" />）より <InlineMath math="n = 2" /> が 1 個である。したがって</p>
                <BlockMath math="\mathbb{C}[S_3] \cong \mathbb{C} \times \mathbb{C} \times M_2(\mathbb{C}), \quad 6 = 1 + 1 + 4" />
                <p>である。2 次元の既約表現は、Example 12.5-2 の <InlineMath math="W" /> で与えられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の結果は、有限群の表現論の出発点になります。
            </p>

            <ContentBox type="remark" title="表現論への接続">
                <p>Corollary 12.5-1 の因子 <InlineMath math="M_{n_l}(\mathbb{C})" /> は、<InlineMath math="G" /> の <InlineMath math="n_l" /> 次元の既約表現と 1 対 1 に対応し、因子の個数 <InlineMath math="s" /> は <InlineMath math="\mathbb{C}[G]" /> の中心の次元、すなわち <InlineMath math="G" /> の共役類の個数に等しいことが示されます。4-15 表現論I では、指標を用いてこれらの既約表現を具体的に調べ、指標の直交関係などの理論を展開します。標数が <InlineMath math="|G|" /> を割る場合のモジュラー表現論では、群環が半単純でないことから、より複雑な構造が現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§12.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>群の元を基底とし、群の積を延長した多元環を群環 <InlineMath math="k[G]" /> といい、<InlineMath math="k[G]" />-加群は <InlineMath math="G" /> の表現と同じものである。</li>
                    <li>マシュケの定理：<InlineMath math="k" /> の標数が <InlineMath math="|G|" /> を割らなければ <InlineMath math="k[G]" /> は半単純環であり、表現は既約表現の直和に分解する。証明は射影の平均化による。</li>
                    <li>標数が <InlineMath math="|G|" /> を割ると、<InlineMath math="\mathbb{F}_2[\mathbb{Z}/2\mathbb{Z}]" /> のように半単純でなくなる。</li>
                    <li><InlineMath math="\displaystyle \mathbb{C}[G] \cong \prod_l M_{n_l}(\mathbb{C})" />、<InlineMath math="\displaystyle \sum_l n_l^2 = |G|" /> であり、<InlineMath math="S_3" /> では <InlineMath math="6 = 1 + 1 + 4" /> となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
