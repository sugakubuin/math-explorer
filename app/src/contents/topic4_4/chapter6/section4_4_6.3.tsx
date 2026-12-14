import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RepresentationAndIntegrableSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">特殊関数の多くの公式には、背後に群の対称性や可積分な力学系があります。本節では、その代表的な例を紹介し、表現論と可積分系理論への橋渡しをします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまで、特殊関数の公式は計算によって導いてきました。同じ公式を対称性の立場から見直すと、なぜ直交性や加法定理が成り立つのかが理解できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">回転群と球面調和関数</h2>
            <p className="leading-relaxed">対称性を扱う言葉を用意します。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (群とユニタリ表現)">
                <p>結合法則を満たす積をもち、単位元と各元の逆元がある集合 <InlineMath math="G" /> を<b>群</b>という。<InlineMath math="G" /> の各元 <InlineMath math="g" /> に、ヒルベルト空間 <InlineMath math="V" /> の内積を保つ線形全単射 <InlineMath math="\pi(g)" /> を対応させ、<InlineMath math="\pi(gh) = \pi(g)\pi(h)" /> が成り立つとき、<InlineMath math="\pi" /> を <InlineMath math="G" /> の<b>ユニタリ表現</b>という。閉部分空間 <InlineMath math="W" /> がすべての <InlineMath math="\pi(g)" /> で保たれるとき<b>不変部分空間</b>という。<InlineMath math="\{0\}" /> と <InlineMath math="V" /> のほかに不変部分空間がなければ、<b>既約</b>という。<InlineMath math="g \mapsto \langle\pi(g)u, v\rangle" /> の形の関数を<b>行列要素</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (回転群の作用)">
                <p>行列式が <InlineMath math="1" /> の3次直交行列の全体 <InlineMath math="SO(3)" /> は、行列の積で群になる。球面上の関数に次の式で作用させると、球面上の積分は回転で変わらないので、<InlineMath math="L^2(S^2)" /> 上のユニタリ表現になる。</p>
                <BlockMath math="(\pi(g)f)(\xi) = f(g^{-1}\xi)" />
            </ContentBox>
            <p className="leading-relaxed">この表現は、球面調和関数の次数ごとに分解します。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (既約分解)">
                <p>各 <InlineMath math="\mathcal{H}_n" /> は <InlineMath math="\pi" /> で保たれ、<b>既約</b>である（<InlineMath math="0" /> と全体以外に不変な部分空間がない）。<InlineMath math="L^2(S^2)" /> は <InlineMath math="\mathcal{H}_n" />（<InlineMath math="n \ge 0" />）の直和に分解する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>回転は調和性と次数を保つので、<InlineMath math="\mathcal{H}_n" /> は不変で、直和分解は Theorem 4.6-2 による。<InlineMath math="z" /> 軸まわりの回転で不変な <InlineMath math="\mathcal{H}_n" /> の元は、<InlineMath math="Y_n^m" /> の変換則 <InlineMath math="e^{-im\alpha}" /> から <InlineMath math="Y_n^0" /> の定数倍に限られる。<InlineMath math="V \ne 0" /> を不変部分空間とすると、回転すれば北極で値が <InlineMath math="0" /> でない <InlineMath math="f \in V" /> がとれる。<InlineMath math="z" /> 軸まわりに平均すると、<InlineMath math="0" /> でない軸対称な元が <InlineMath math="V" /> に得られ、<InlineMath math="Y_n^0 \in V" /> となる。<InlineMath math="V \ne \mathcal{H}_n" /> なら直交補空間も不変なので、同じく <InlineMath math="Y_n^0" /> を含み、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">既約表現の行列要素を計算すると、ルジャンドル多項式が現れます。</p>

            <ContentBox type="example" title="Example 6.3-2 (行列要素としてのルジャンドル多項式)">
                <p><InlineMath math="e_3" /> を北極、<InlineMath math="\beta" /> を <InlineMath math="e_3" /> と <InlineMath math="ge_3" /> のなす角とする。再生核の性質と加法定理から、次を得る。</p>
                <BlockMath math="\langle\pi(g)\,Y_n^0,\; Y_n^0\rangle = P_n(\cos\beta)" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">既約であるとは、回転で保たれる部分空間にそれ以上分けられないという意味です。球面調和関数の次数は、回転群の表現の種類を区別する番号になっています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">平面の運動群とベッセル関数</h2>
            <p className="leading-relaxed">平面の平行移動と回転を合わせた変換の全体は群になり、<b>平面の運動群</b>といいます。ベッセル関数はこの群に対応します。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (平行移動の行列要素)">
                <p><InlineMath math="L^2" /> 空間を単位円周上でとり、ベクトル <InlineMath math="v" /> の平行移動を、掛け算 <InlineMath math="(T_vf)(\psi) = e^{i(v_1\cos\psi + v_2\sin\psi)}f(\psi)" /> で表す。<InlineMath math="T" /> はユニタリ表現である。<InlineMath math="v = (0,r)" />、<InlineMath math="e_n = e^{in\psi}" /> とし、内積を円周上の平均とすると、次が成り立つ。</p>
                <BlockMath math="\langle T_v\,e_0,\; e_n\rangle = J_n(r)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>絶対値 <InlineMath math="1" /> の掛け算なのでユニタリで、<InlineMath math="T_{v+w} = T_vT_w" /> である。左辺は <InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^\pi e^{ir\sin\psi}e^{-in\psi}d\psi" /> で、ヤコビ＝アンガー展開（Corollary 5.1-1）のフーリエ係数に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">表現の性質 <InlineMath math="T_{v+w} = T_vT_w" /> を行列要素で書くと、ベッセル関数の加法定理（Proposition 5.2-3）になります。このように、加法定理は群の掛け算の反映です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">同じ構造は、他の特殊関数にも当てはまります。どの群のどの表現の行列要素になるかがわかると、直交性、微分方程式、加法定理を、表現の性質として統一的に理解できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">直交多項式と戸田格子</h2>
            <p className="leading-relaxed">直交多項式の重みを時間とともに変形すると、漸化式の係数が可積分な力学系に従います。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (戸田格子)">
                <p><InlineMath math="\mu" /> を、台がコンパクトな無限集合である測度とする。重み <InlineMath math="e^{xt}d\mu(x)" /> のモニックな直交多項式の漸化式の係数 <InlineMath math="\alpha_n(t)" />、<InlineMath math="\beta_n(t)" />（<InlineMath math="\beta_0 = 0" />）は、次を満たす。</p>
                <BlockMath math="\begin{aligned} \alpha_n' &= \beta_{n+1} - \beta_n \\ \beta_n' &= \beta_n\,(\alpha_n - \alpha_{n-1}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h_n = \int p_n^2e^{xt}d\mu" /> を微分する。<InlineMath math="\partial_tp_n" /> は <InlineMath math="n" /> 次未満なので <InlineMath math="p_n" /> と直交し、<InlineMath math="h_n' = \int xp_n^2e^{xt}d\mu = \alpha_nh_n" /> となる。<InlineMath math="\beta_n = h_n/h_{n-1}" /> から第2式を得る。次に <InlineMath math="p_n = x^n + c_nx^{n-1} + \cdots" /> とおくと、漸化式から <InlineMath math="\alpha_n = c_n - c_{n+1}" /> である。<InlineMath math="\int p_np_{n-1}e^{xt}d\mu = 0" /> を微分すると <InlineMath math="c_n'h_{n-1} + h_n = 0" />、すなわち <InlineMath math="c_n' = -\beta_n" /> となり、第1式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な重みで、方程式を確かめます。</p>

            <ContentBox type="example" title="Example 6.3-3 (ガウス型の重み)">
                <p><InlineMath math="d\mu = e^{-x^2}dx" /> の場合も同じ計算ができる。重みは中心が <InlineMath math="t/2" /> にずれたガウス型になるので、<InlineMath math="\alpha_n = t/2" />、<InlineMath math="\beta_n = n/2" /> である。<InlineMath math="\alpha_n' = 1/2 = \beta_{n+1} - \beta_n" /> が確かに成り立つ。</p>
            </ContentBox>
            <p className="leading-relaxed">時間に依存する重みを考えると、直交多項式の理論は力学系の解を与えます。静的な関数の性質が、時間発展する系の厳密な解に結びつくのです。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="この先の分野">
                <p>表現論の立場では、超幾何関数やヤコビ多項式は、対称空間の球関数として統一されます。<InlineMath math="q" /> 類似は量子群の表現に対応します。可積分系の立場では、<InlineMath math="h_n" /> はハンケル行列式の比であり、そのタウ関数が双線形方程式を満たします。パンルヴェ方程式は、可積分な偏微分方程式の相似解としても現れます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>球面調和関数は回転群の既約表現をなし、ルジャンドル多項式はその行列要素である（Definition 6.3-1、Theorem 6.3-1）。</li>
                    <li>ベッセル関数は平面の運動群の行列要素として現れる（Proposition 6.3-1）。</li>
                    <li>直交多項式の重みの変形は、戸田格子を与える（Theorem 6.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
