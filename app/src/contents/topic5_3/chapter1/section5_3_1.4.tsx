import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigK14 } from '../figures/Figures';

export default function KakutaniFixedPointAndNash() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ブラウワーの不動点定理は、1 点を 1 点に写す連続写像を扱います。しかし、現実の問題には、1 つの状態に対して、複数の応答が対応するものがあります。たとえば、ゲームで、相手の戦略が決まったときの自分の最適な戦略は、同じ利得を与える戦略が複数あれば、1 つに決まりません。このとき、応答は、点ではなく集合になります。</p>

            <p className="leading-relaxed">この節では、点に集合を対応させる写像（集合値写像）に対する不動点定理、すなわち角谷（かくたに）の不動点定理を、ブラウワーの定理から導きます。そして、その応用として、有限ゲームには、必ずナッシュ均衡が存在することを証明します。ナッシュ均衡は、経済学やゲーム理論の基本概念で、後の応用系の科目でも詳しく扱われます。ここでは、存在の証明が、不動点定理そのものであることを示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">集合値写像と角谷の不動点定理</h2>

            <ContentBox type="definition" title="Definition 1.4-1 (集合値写像と閉グラフ)">
                <p><InlineMath math="C \subset \mathbb{R}^n" /> とする。各 <InlineMath math="x \in C" /> に、<InlineMath math="C" /> の空でない部分集合 <InlineMath math="\Phi(x)" /> を対応させる規則 <InlineMath math="\Phi" /> を、<InlineMath math="C" /> 上の<b>集合値写像</b>といい、<InlineMath math="\Phi: C \rightrightarrows C" /> と書く。<InlineMath math="\Phi" /> の<b>グラフ</b>を、<InlineMath math="\{(x, y) \in C \times C : y \in \Phi(x)\}" /> で定める。グラフが <InlineMath math="C \times C" /> の閉集合であるとき、<InlineMath math="\Phi" /> は<b>閉グラフをもつ</b>という。点 <InlineMath math="x" /> が <InlineMath math="x \in \Phi(x)" /> を満たすとき、<InlineMath math="x" /> を <InlineMath math="\Phi" /> の<b>不動点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (不連続な 1 変数の対応)">
                <p><InlineMath math="C = [0, 1]" /> 上で、<InlineMath math="\Phi(x) = \{1\}" />（<InlineMath math="x < 1/2" />）、<InlineMath math="\Phi(1/2) = [0, 1]" />、<InlineMath math="\Phi(x) = \{0\}" />（<InlineMath math="x > 1/2" />）とする。値はすべて凸集合で、グラフは、<InlineMath math="\{(x, 1) : x < 1/2\}" /> と、線分 <InlineMath math="\{1/2\} \times [0, 1]" /> と、<InlineMath math="\{(x, 0) : x > 1/2\}" /> の和集合の閉包で、閉集合である。<InlineMath math="\Phi" /> に連続な 1 価関数の選択はないが、<InlineMath math="1/2 \in \Phi(1/2)" /> なので、<InlineMath math="x = 1/2" /> が不動点である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>集合値写像 <InlineMath math="\Phi" /> のグラフ（Example 1.4-1。縦の線分で <InlineMath math="x = 1/2" /> の値の集合 <InlineMath math="[0, 1]" /> を表す。対角線 <InlineMath math="y = x" /> との交点 <InlineMath math="(1/2, 1/2)" /> が不動点である）</>}>
                <FigK14 />
            </Figure>

            <p className="leading-relaxed">このグラフを見ると、対角線と、縦の線分が交わっていることが分かります。連続な関数なら、グラフが連続な曲線になるので、対角線と必ず交わります。集合値写像でも、値が凸で、グラフが閉であれば、同じことが成り立つというのが、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (角谷の不動点定理)">
                <p><InlineMath math="C \subset \mathbb{R}^n" /> を、空でないコンパクト凸集合とする。<InlineMath math="\Phi: C \rightrightarrows C" /> が、すべての <InlineMath math="x" /> で <InlineMath math="\Phi(x)" /> が凸で、閉グラフをもつならば、<InlineMath math="\Phi" /> は不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(i) <InlineMath math="C" /> が <InlineMath math="n" /> 単体 <InlineMath math="\Delta" /> の場合。Lemma 1.1-3 により、目の細かさが <InlineMath math="1/m" /> 以下の、<InlineMath math="\Delta" /> の三角形分割 <InlineMath math="\mathcal{T}_m" /> を取る。<InlineMath math="\mathcal{T}_m" /> の各頂点 <InlineMath math="v" /> に、点 <InlineMath math="y_v \in \Phi(v)" /> を 1 つ選ぶ。<InlineMath math="\mathcal{T}_m" /> の単体 <InlineMath math="\sigma" /> の頂点を <InlineMath math="v_0, \dots, v_n" /> とし、<InlineMath math="\displaystyle x = \sum_i\lambda_iv_i \in \sigma" /> に対し、<InlineMath math="\displaystyle f_m(x) = \sum_i\lambda_iy_{v_i}" /> と定める。<InlineMath math="\sigma" /> と <InlineMath math="\sigma'" /> の共通部分は共通の面なので、この定義は、重なる部分で一致し、<InlineMath math="f_m: \Delta \to \Delta" /> は連続である（値は <InlineMath math="\Delta" /> の凸性により <InlineMath math="\Delta" /> に属する）。</p>
                <p>Theorem 1.1-1 により、<InlineMath math="f_m(x_m) = x_m" /> となる <InlineMath math="x_m" /> が存在する。<InlineMath math="x_m" /> を含む単体の頂点を <InlineMath math="v_i^m" />、重心座標を <InlineMath math="\lambda_i^m" />、対応する点を <InlineMath math="y_i^m = y_{v_i^m} \in \Phi(v_i^m)" /> とすると、<InlineMath math="\displaystyle x_m = \sum_i\lambda_i^mv_i^m = \sum_i\lambda_i^my_i^m" /> である。<InlineMath math="\Delta" /> のコンパクト性により、部分列を取って、<InlineMath math="\lambda_i^m \to \lambda_i" />、<InlineMath math="y_i^m \to y_i" />、<InlineMath math="x_m \to x^*" /> としてよい。<InlineMath math="|v_i^m - x_m| \le 1/m" /> から、<InlineMath math="v_i^m \to x^*" /> である。</p>
                <p><InlineMath math="(v_i^m, y_i^m)" /> は <InlineMath math="\Phi" /> のグラフの点で、グラフは閉集合なので、<InlineMath math="y_i \in \Phi(x^*)" /> である。<InlineMath math="\Phi(x^*)" /> は凸なので、<InlineMath math="\displaystyle x^* = \sum_i\lambda_iy_i \in \Phi(x^*)" /> となり、<InlineMath math="x^*" /> は不動点である。</p>
                <p>(ii) 一般の <InlineMath math="C" /> の場合。<InlineMath math="C" /> を含む <InlineMath math="n" /> 単体 <InlineMath math="\Delta" /> を取り、最近点への射影 <InlineMath math="r: \Delta \to C" />（4-1 関数解析 の Theorem 7.1-1）を使って、<InlineMath math="\Phi'(x) = \Phi(r(x))" /> とおく。<InlineMath math="\Phi': \Delta \rightrightarrows \Delta" /> は、値が凸で、グラフが閉である。(i) により <InlineMath math="x^* \in \Phi'(x^*) = \Phi(r(x^*)) \subset C" /> となる <InlineMath math="x^*" /> がある。<InlineMath math="x^* \in C" /> なので <InlineMath math="r(x^*) = x^*" /> で、<InlineMath math="x^* \in \Phi(x^*)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ナッシュ均衡の存在</h2>

            <p className="leading-relaxed">角谷の定理の最も有名な応用が、ゲーム理論の均衡の存在です。まず、有限個のプレイヤーが、有限個の戦略から選ぶゲームを定式化します。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (有限ゲームとナッシュ均衡)">
                <p>プレイヤー <InlineMath math="1, \dots, N" /> がいて、プレイヤー <InlineMath math="i" /> の<b>純粋戦略</b>の集合が <InlineMath math="S_i = \{1, \dots, m_i\}" />、利得関数が <InlineMath math="u_i: S_1 \times \dots \times S_N \to \mathbb{R}" /> であるとする。プレイヤー <InlineMath math="i" /> の<b>混合戦略</b>とは、<InlineMath math="S_i" /> の上の確率ベクトル <InlineMath math="\sigma_i = (\sigma_i(1), \dots, \sigma_i(m_i))" /> で、その全体を単体 <InlineMath math="\Delta_i" /> とする。混合戦略の組 <InlineMath math="\sigma = (\sigma_1, \dots, \sigma_N)" /> に対する、プレイヤー <InlineMath math="i" /> の期待利得を、次で定める。</p>
                <BlockMath math="U_i(\sigma) = \sum_{s \in S}\Bigl(\prod_{j = 1}^N\sigma_j(s_j)\Bigr)u_i(s)" />
                <p>混合戦略の組 <InlineMath math="\sigma^*" /> が<b>ナッシュ均衡</b>であるとは、すべての <InlineMath math="i" /> と、すべての <InlineMath math="\tau_i \in \Delta_i" /> について、他のプレイヤーの戦略 <InlineMath math="\sigma_{-i}^*" /> を固定したとき、次が成り立つことをいう。</p>
                <BlockMath math="U_i(\sigma^*) \ge U_i(\tau_i, \sigma_{-i}^*)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (コイン合わせ)">
                <p>2 人のプレイヤーが、表（<InlineMath math="H" />）か裏（<InlineMath math="T" />）を同時に出し、そろえばプレイヤー 1 が <InlineMath math="1" />、そろわなければ <InlineMath math="-1" /> の利得を得る（プレイヤー 2 は反対）。純粋戦略の組は、どれも、一方が戦略を変えれば得をするので、純粋戦略のナッシュ均衡はない。</p>
                <p>混合戦略では、プレイヤー 2 が <InlineMath math="H" /> を確率 <InlineMath math="q" /> で出すとき、プレイヤー 1 の期待利得は、<InlineMath math="H" /> を出すと <InlineMath math="q - (1 - q) = 2q - 1" />、<InlineMath math="T" /> を出すと <InlineMath math="1 - 2q" /> である。<InlineMath math="q = 1/2" /> なら、どちらを出しても、すなわちどのような混合戦略でも、期待利得が <InlineMath math="0" /> で等しい。対称に、プレイヤー 1 が確率 <InlineMath math="1/2" /> で <InlineMath math="H" /> を出すとき、プレイヤー 2 の期待利得も <InlineMath math="0" /> で変わらない。よって、<InlineMath math="\sigma^* = ((1/2, 1/2), (1/2, 1/2))" /> はナッシュ均衡である。</p>
            </ContentBox>

            <p className="leading-relaxed">混合戦略を認めると、この例のように、均衡が存在するようになります。一般に、次の定理が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (ナッシュの定理)">
                <p>有限ゲームには、混合戦略のナッシュ均衡が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C = \Delta_1 \times \dots \times \Delta_N" /> は、ユークリッド空間のコンパクト凸集合である。<InlineMath math="\sigma \in C" /> に対し、プレイヤー <InlineMath math="i" /> の最適応答の集合を、次で定める。</p>
                <BlockMath math="\begin{aligned}B_i(\sigma_{-i}) = \{\tau_i \in \Delta_i :\ &U_i(\tau_i, \sigma_{-i}) \ge U_i(\rho_i, \sigma_{-i}) \\ &(\rho_i \in \Delta_i)\}\end{aligned}" />
                <p><InlineMath math="\Phi(\sigma) = B_1(\sigma_{-1}) \times \dots \times B_N(\sigma_{-N})" /> とおく。<InlineMath math="\sigma^*" /> がナッシュ均衡であることと、<InlineMath math="\sigma^* \in \Phi(\sigma^*)" /> であることは、定義から同値である。角谷の定理の仮定を確かめる。</p>
                <p>空でないこと：<InlineMath math="U_i(\cdot, \sigma_{-i})" /> は <InlineMath math="\Delta_i" /> 上の連続関数で、<InlineMath math="\Delta_i" /> はコンパクトなので、最大値をとる点が存在する。凸であること：<InlineMath math="U_i" /> は <InlineMath math="\tau_i" /> について線形（多重線形）なので、最大値を与える <InlineMath math="\tau_i, \tau_i'" /> の凸結合も、同じ値を与える。閉グラフであること：<InlineMath math="\sigma^k \to \sigma" />、<InlineMath math="\tau^k \in \Phi(\sigma^k)" />、<InlineMath math="\tau^k \to \tau" /> とする。各 <InlineMath math="i" /> と <InlineMath math="\rho_i \in \Delta_i" /> について <InlineMath math="U_i(\tau_i^k, \sigma_{-i}^k) \ge U_i(\rho_i, \sigma_{-i}^k)" /> で、<InlineMath math="U_i" /> は連続なので、極限で <InlineMath math="U_i(\tau_i, \sigma_{-i}) \ge U_i(\rho_i, \sigma_{-i})" /> を得る。よって <InlineMath math="\tau \in \Phi(\sigma)" /> である。</p>
                <p>Theorem 1.4-1 により、<InlineMath math="\Phi" /> は不動点をもち、それがナッシュ均衡である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">存在が分かった均衡が、複数ある例を見ます。</p>

            <ContentBox type="example" title="Example 1.4-3 (男女の争い)">
                <p>2 人のプレイヤーが、<InlineMath math="A" /> か <InlineMath math="B" /> を選ぶ。両方が <InlineMath math="A" /> なら利得は <InlineMath math="(2, 1)" />、両方が <InlineMath math="B" /> なら <InlineMath math="(1, 2)" />、そろわなければ <InlineMath math="(0, 0)" /> とする。純粋戦略の均衡は、<InlineMath math="(A, A)" /> と <InlineMath math="(B, B)" /> である。混合戦略の均衡を探す。プレイヤー 1 が <InlineMath math="A" /> を確率 <InlineMath math="p" />、プレイヤー 2 が <InlineMath math="A" /> を確率 <InlineMath math="q" /> で選ぶとする。</p>
                <p>プレイヤー 2 の期待利得は、<InlineMath math="A" /> を選ぶと <InlineMath math="p" />、<InlineMath math="B" /> を選ぶと <InlineMath math="2(1 - p)" /> で、<InlineMath math="0 < q < 1" /> の均衡では両者が等しいので <InlineMath math="p = 2/3" /> である。プレイヤー 1 の期待利得は、<InlineMath math="A" /> を選ぶと <InlineMath math="2q" />、<InlineMath math="B" /> を選ぶと <InlineMath math="1 - q" /> で、<InlineMath math="q = 1/3" /> である。したがって、第 3 の均衡 <InlineMath math="p = 2/3" />、<InlineMath math="q = 1/3" /> があり、各プレイヤーの期待利得は <InlineMath math="2/3" /> である。この例のように、ナッシュ均衡は一意とは限らない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミニマックス定理</h2>

            <p className="leading-relaxed">2 人のプレイヤーの利得の和が <InlineMath math="0" /> であるゲーム（零和ゲーム）では、ナッシュの定理から、フォン・ノイマン（von Neumann）のミニマックス定理が従います。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (ミニマックス定理)">
                <p><InlineMath math="A" /> を <InlineMath math="m \times n" /> 実行列とし、<InlineMath math="\Delta_m" />、<InlineMath math="\Delta_n" /> を確率ベクトルの集合とする。このとき、次が成り立つ。</p>
                <BlockMath math="\max_{x \in \Delta_m}\ \min_{y \in \Delta_n}\ x^\top Ay = \min_{y \in \Delta_n}\ \max_{x \in \Delta_m}\ x^\top Ay" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>プレイヤー 1 の利得を <InlineMath math="x^\top Ay" />、プレイヤー 2 の利得を <InlineMath math="-x^\top Ay" /> とする零和ゲームを考える。Theorem 1.4-2 により、ナッシュ均衡 <InlineMath math="(x^*, y^*)" /> が存在し、すべての <InlineMath math="x" />、<InlineMath math="y" /> で <InlineMath math="x^\top Ay^* \le x^{*\top}Ay^* \le x^{*\top}Ay" /> が成り立つ。よって、次の 2 つの評価を得る。</p>
                <BlockMath math="\max_x\min_yx^\top Ay \ge \min_yx^{*\top}Ay = x^{*\top}Ay^* = \max_xx^\top Ay^* \ge \min_y\max_xx^\top Ay" />
                <p>一方、一般に <InlineMath math="\displaystyle \max_x\min_y \le \min_y\max_x" /> なので、等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ミニマックス定理の仮定を満たす、最も有名なゲームで、均衡を確かめます。</p>

            <ContentBox type="example" title="Example 1.4-4 (じゃんけんの利得行列)">
                <p>利得行列 <InlineMath math="A = \begin{pmatrix}0&-1&1\\1&0&-1\\-1&1&0\end{pmatrix}" />（行がプレイヤー 1 のグー、チョキ、パー、列がプレイヤー 2 のグー、チョキ、パー）の零和ゲームでは、<InlineMath math="x^* = y^* = (1/3, 1/3, 1/3)" /> が均衡である。実際、どの列についても、<InlineMath math="x^{*\top}A" /> の成分は <InlineMath math="0" /> で、どの行についても、<InlineMath math="Ay^*" /> の成分は <InlineMath math="0" /> なので、<InlineMath math="x^\top Ay^* = x^{*\top}Ay = 0" /> である。ミニマックス値は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">存在定理が、ゲーム理論や経済学でどのように使われるかを、整理しておきます。</p>

            <ContentBox type="remark" title="ナッシュ均衡と不動点定理">
                <p>ナッシュ（Nash）は 1950 年に、ブラウワーの不動点定理を用いて、この存在定理を証明しました。ここで使った角谷（Kakutani）の定理は、1941 年に、フォン・ノイマンのミニマックス定理の証明を簡略にする目的で、ブラウワーの定理から導かれました。経済学でも、一般均衡の存在を示すアロー＝ドブルー（Arrow–Debreu）の定理は、角谷の定理に基づきます。</p>
                <p>存在は示されますが、均衡を求める効率的な方法は一般には知られておらず、計算の複雑さの理論では、ブラウワーの不動点を求める問題と同程度に難しいクラスに属することが分かっています。また、均衡が複数あるとき（Example 1.4-3）、どれが実現するかは、ゲームの外の要因で決まります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、第 1 章の不動点定理は、有限次元の写像、無限次元のコンパクト写像、集合値写像へと広がりました。次の章では、不動点の存在を、写像度という整数の不変量で捉え直し、解の個数や安定性まで調べます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>集合値写像は、値が凸で、グラフが閉であれば、不動点をもつ（Definition 1.4-1、Theorem 1.4-1）。</li>
                    <li>有限ゲームには、混合戦略のナッシュ均衡が存在する（Theorem 1.4-2）。</li>
                    <li>零和ゲームでは、ナッシュの定理からミニマックス定理が従う（Corollary 1.4-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
