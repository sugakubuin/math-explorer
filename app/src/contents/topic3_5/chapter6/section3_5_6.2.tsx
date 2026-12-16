import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function DAlembertSolution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                無限に長い弦の初期値問題は、一般解 <InlineMath math="F(x + ct) + G(x - ct)" /> に初期条件を課すだけで完全に解けます。この節では、その結果であるダランベールの公式を導き、解の値が初期値のどの範囲で決まるか（依存域）を調べます。そこから、波動方程式では影響が有限の速さでしか伝わらないことがわかります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">波動方程式は、左向きと右向きに進む2つの波の重ね合わせとして解けます。2つの任意関数を、初期の形と初期の速度という2つの条件で決定するのが、この節の流れです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ダランベールの解の導出</h2>

            <p className="leading-relaxed">
                初期変位 <InlineMath math="f" /> と初速度 <InlineMath math="g" /> を与えた問題 <InlineMath math="u_{tt} = c^2u_{xx}" />（<InlineMath math="x \in \mathbb{R}" />）、<InlineMath math="u(x, 0) = f(x)" />、<InlineMath math="u_t(x, 0) = g(x)" /> を考えます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ダランベールの公式)">
                <p><InlineMath math="f \in C^2(\mathbb{R})" />、<InlineMath math="g \in C^1(\mathbb{R})" /> とする。</p>
                <BlockMath math="\begin{aligned} u(x, t) &= \frac{f(x + ct) + f(x - ct)}{2} \\ &\quad + \frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,ds \end{aligned}" />
                <p>は初期値問題の <InlineMath math="C^2" /> 解であり、<InlineMath math="C^2" /> 解はこれに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性と導出：<InlineMath math="u" /> を <InlineMath math="C^2" /> 解とする。<InlineMath math="\xi = x + ct" />、<InlineMath math="\eta = x - ct" /> とおくと、Example 4.4-3 から <InlineMath math="v_{\xi\eta} = 0" /> である。<InlineMath math="v_\xi" /> は <InlineMath math="\eta" /> によらないので <InlineMath math="v_\xi = h(\xi)" /> と書け、<InlineMath math="h" /> の原始関数を <InlineMath math="F" /> とすると <InlineMath math="v - F(\xi)" /> は <InlineMath math="\xi" /> によらない。よって <InlineMath math="u = F(x + ct) + G(x - ct)" /> である。初期条件から</p>
                <BlockMath math="F + G = f, \qquad c(F' - G') = g" />
                <p>である。後者を積分して <InlineMath math="\displaystyle F - G = \frac{1}{c}\int_0^xg + K" />（<InlineMath math="K" /> は定数）を得て、前者と連立すると</p>
                <BlockMath math="\begin{aligned} F(x) &= \frac{f(x)}{2} + \frac{1}{2c}\int_0^xg + \frac{K}{2}, \\ G(x) &= \frac{f(x)}{2} - \frac{1}{2c}\int_0^xg - \frac{K}{2} \end{aligned}" />
                <p>である。<InlineMath math="F(x + ct) + G(x - ct)" /> に代入すると定数 <InlineMath math="K" /> は消え、公式の <InlineMath math="u" /> を得る。よって解は公式のものに限る。</p>
                <p>存在：公式の第 1 項は <InlineMath math="f \in C^2" /> の合成なので <InlineMath math="C^2" />、第 2 項は <InlineMath math="g \in C^1" /> の原始関数（<InlineMath math="C^2" />）の差なので <InlineMath math="C^2" /> である。どちらも <InlineMath math="F(x + ct) + G(x - ct)" /> の形なので方程式を満たし、<InlineMath math="t = 0" /> で <InlineMath math="u = f" />、<InlineMath math="u_t = \frac{c f' - cf'}{2} + \frac{cg + cg}{2c} = g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">公式の2つの項は、それぞれ初期の形と初期の速度の影響を表しています。</p>

            <p className="leading-relaxed">
                初速度が 0 なら、解は初期波形の半分ずつが左右に進むものになります。
            </p>

            <ContentBox type="example" title="Example 6.2-1 (定在波の分解)">
                <p><InlineMath math="f = \sin x" />、<InlineMath math="g = 0" /> とすると</p>
                <BlockMath math="u = \frac{\sin(x + ct) + \sin(x - ct)}{2} = \sin x\cos ct" />
                <p>である。右辺は形の変わらない定在波だが、左辺は左右に進む 2 つの進行波の和である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (点状の衝撃)">
                <p><InlineMath math="f = 0" />、<InlineMath math="g = \mathbf{1}_{[-a,a]}/(2a)" />（全体の衝撃量が 1 の初速度）とすると</p>
                <BlockMath math="u(x, t) = \frac{1}{2c}\cdot\frac{\big|[x - ct, x + ct] \cap [-a, a]\big|}{2a}" />
                <p>である（<InlineMath math="|\cdot|" /> は区間の長さ）。<InlineMath math="g" /> は連続でないが、公式は意味を持ち、弱い意味の解（§9.1）を与える。<InlineMath math="a \to 0" /> とすると、<InlineMath math="|x| < ct" /> では区間 <InlineMath math="[-a, a]" /> がすべて含まれて <InlineMath math="u \to 1/(2c)" />、<InlineMath math="|x| > ct" /> では <InlineMath math="u \to 0" /> である。点を叩くと、弦は速さ <InlineMath math="c" /> で広がる区間の中で一様に持ち上がる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">公式を見ると、ある点の未来の値を知るのに、すべての場所の初期値は必要ないことがわかります。この事実を詳しく調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">依存域・影響域と有限伝播速度</h2>

            <p className="leading-relaxed">
                ダランベールの公式の右辺には、区間 <InlineMath math="[x - ct, x + ct]" /> の初期値しか現れません。これを幾何的に表す用語を定義します。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (依存域と影響域)">
                <p>点 <InlineMath math="(x_0, t_0)" />（<InlineMath math="t_0 > 0" />）に対して、区間 <InlineMath math="[x_0 - ct_0, x_0 + ct_0]" /> を<b>依存域</b>という。点 <InlineMath math="x_0" /> に対して、集合 <InlineMath math="\{(x, t) : |x - x_0| \le ct, t \ge 0\}" /> を<b>影響域</b>という。依存域の両端と <InlineMath math="(x_0, t_0)" /> を結ぶ 2 本の直線 <InlineMath math="x \pm ct = " /> 一定は、特性曲線である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (初期変位の台の伝播)">
                <p>初期変位 <InlineMath math="f" /> が <InlineMath math="[1, 2]" /> の外で 0、初速度 <InlineMath math="g = 0" /> とする。<InlineMath math="u = (f(x + ct) + f(x - ct))/2" /> が 0 でないのは <InlineMath math="x + ct \in [1, 2]" /> または <InlineMath math="x - ct \in [1, 2]" /> のときなので、<InlineMath math="u(\cdot, t)" /> の台は</p>
                <BlockMath math="[1 - ct, 2 - ct] \cup [1 + ct, 2 + ct]" />
                <p>に含まれる。<InlineMath math="ct > 1/2" /> では 2 つの区間は離れ、初期の山は高さが半分の 2 つの山に分かれて左右に進む。各点 <InlineMath math="x_0 \in [1, 2]" /> の影響域の和集合の外では、常に <InlineMath math="u = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この性質を命題にまとめます。</p>

            <p className="leading-relaxed">
                一般に、初期値が依存域で 0 なら解も 0 です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (有限伝播速度)">
                <p><InlineMath math="f, g" /> が区間 <InlineMath math="[x_0 - ct_0, x_0 + ct_0]" /> で 0 ならば、ダランベールの公式の解は <InlineMath math="u(x_0, t_0) = 0" /> を満たす。言い換えると、初期値の変化は速さ <InlineMath math="c" /> を超えて伝わらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>公式に現れる値は <InlineMath math="f(x_0 \pm ct_0)" /> と、区間 <InlineMath math="[x_0 - ct_0, x_0 + ct_0]" /> 上の <InlineMath math="g" /> の積分だけであり、仮定からすべて 0 である。2 つの初期値の差にこれを適用すると、初期値を依存域の外で変えても <InlineMath math="u(x_0, t_0)" /> は変わらないことがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">境界がある場合の考え方も確かめます。</p>
            <p className="leading-relaxed">固定された端では、波が向きを反転して戻ってきます。</p>

            <p className="leading-relaxed">
                境界がある半無限の弦も、奇関数延長でダランベールの公式に帰着できます。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (固定端での反射)">
                <p><InlineMath math="x > 0" /> の弦で端を固定し（<InlineMath math="u(0, t) = 0" />）、<InlineMath math="g = 0" /> とする。<InlineMath math="f" /> を奇関数 <InlineMath math="\tilde{f}(-x) = -\tilde{f}(x)" /> に延長して全直線でダランベールの公式を使うと、<InlineMath math="u(0, t) = (\tilde{f}(ct) + \tilde{f}(-ct))/2 = 0" /> となり、境界条件が満たされる。<InlineMath math="f" /> が <InlineMath math="x = 3" /> の近くの山なら、左に進む半分の山は時刻 <InlineMath math="3/c" /> で端に達し、その後は延長部分から来た「上下逆の山」 <InlineMath math="-\tilde{f}" /> が右に進む。固定端では波は符号を反転して反射する。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>固定端での反射。<InlineMath math="c=1" />、山の中心 <InlineMath math="x=3" /> の場合に、<InlineMath math="t=0,3,6" /> の弦の形を示す。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">離れた場所で起こった変化は、波が到達するまでは影響を及ぼしません。この性質は、情報が有限の速さでしか伝わらないという物理の原理にも対応しています。</p>

            <p className="leading-relaxed">
                有限伝播速度は、波動方程式の重要な特徴です。
            </p>

            <ContentBox type="remark" title="双曲型の特徴">
                <p>有限伝播速度は双曲型方程式に共通の性質です。一方、熱方程式では初期値をどこか 1 点の近くで変えると、<InlineMath math="t > 0" /> のすべての点で解の値が変わり（§7.2 の熱核は至るところ正）、ラプラス方程式では境界値の変化が領域全体に瞬時に影響します（§8.2）。また、ダランベールの公式では初期値の折れ目や不連続がそのまま特性曲線に沿って伝わり、熱方程式のような平滑化は起こりません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ダランベールの解（初期値問題）」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「分離変数による境界値問題」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全直線の初期値問題の解はダランベールの公式 <InlineMath math="\displaystyle \frac{f(x+ct)+f(x-ct)}{2} + \frac{1}{2c}\int_{x-ct}^{x+ct}g" /> で与えられ、一意である。</li>
                    <li>点 <InlineMath math="(x_0, t_0)" /> での値は、依存域 <InlineMath math="[x_0 - ct_0, x_0 + ct_0]" /> の初期値だけで決まる。</li>
                    <li>初期値の影響は速さ <InlineMath math="c" /> を超えて伝わらない（有限伝播速度）。</li>
                    <li>固定端のある弦は奇関数延長で解け、波は符号を反転して反射する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
