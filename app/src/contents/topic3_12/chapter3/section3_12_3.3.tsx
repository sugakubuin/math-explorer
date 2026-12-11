import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function ConicSectionsAndDandelinSpheres() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                楕円・放物線・双曲線が「円錐曲線」と呼ばれるのは、円錐を平面で切ったときの切り口として現れるからです。古代ギリシャのアポロニウスが体系的に調べたこの事実を、座標を使って確かめます。さらに、ダンドランの球と呼ばれる 2 つの球を使うと、切り口の焦点・準線が立体図形の中に現れ、§3.2 の性質が一目でわかるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円錐の切り口</h2>

            <p className="leading-relaxed">
                まず、円錐面と、その切り口を定義します。ここでは円錐面を、両方向に無限に伸びる直円錐面とします。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (円錐曲線)">
                <p><InlineMath math="z" /> 軸を軸、原点を頂点、<InlineMath math="\alpha" />（<InlineMath math="0 < \alpha < 90°" />）を半頂角とする直円錐面は、方程式</p>
                <BlockMath math="x^2 + y^2 = z^2\tan^2\alpha" />
                <p>で表される。この円錐面と、頂点を通らない平面の交わりを<b>円錐曲線（conic section）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (切り口の例)">
                <p><InlineMath math="\alpha = 45°" /> の円錐面 <InlineMath math="x^2 + y^2 = z^2" /> を平面で切る。</p>
                <p>(1) 平面 <InlineMath math="z = 1" /> では <InlineMath math="x^2 + y^2 = 1" />（円）。</p>
                <p>(2) 平面 <InlineMath math="z = y + 1" /> では <InlineMath math="x^2 + y^2 = (y + 1)^2" />、すなわち <InlineMath math="x^2 = 2y + 1" />（<InlineMath math="xy" /> 平面への射影が放物線）。</p>
                <p>(3) 平面 <InlineMath math="z = 2y + 1" /> では <InlineMath math="x^2 + y^2 = (2y + 1)^2" />、すなわち <InlineMath math="x^2 - 3y^2 - 4y = 1" />（射影が双曲線）。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>円錐面 <InlineMath math="x^2+y^2=z^2" /> の 3 つの切り口の <InlineMath math="xy" /> 平面への射影。</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">
                この例で見られる「平面の傾きによって曲線の型が変わる」という現象を、一般的に述べます。平面が水平面となす角を <InlineMath math="\beta" /> とすると、<InlineMath math="\alpha" /> と <InlineMath math="\beta" /> の大小だけで型が決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (切り口の分類)">
                <p>円錐面 <InlineMath math="x^2 + y^2 = z^2\tan^2\alpha" /> と、水平面となす角が <InlineMath math="\beta" />（<InlineMath math="0 \leqq \beta < 90°" />）の、頂点を通らない平面の切り口は、次のようになる。</p>
                <p>(1) <InlineMath math="\beta < 90° - \alpha" /> ならば楕円（<InlineMath math="\beta = 0" /> のときは円）。</p>
                <p>(2) <InlineMath math="\beta = 90° - \alpha" /> ならば放物線。</p>
                <p>(3) <InlineMath math="\beta > 90° - \alpha" /> ならば双曲線。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>円錐面は <InlineMath math="z" /> 軸のまわりの回転で不変なので、平面は <InlineMath math="z = y\tan\beta + h" />（<InlineMath math="h \neq 0" />）と仮定してよい。<InlineMath math="\tau = \tan^2\alpha" />、<InlineMath math="T = \tan\beta" /> とおき、円錐面の方程式に代入すると</p>
                <BlockMath math="x^2 + (1 - \tau T^2)y^2 - 2h\tau Ty - h^2\tau = 0" />
                <p>を得る。これは切り口の平面を <InlineMath math="(x, y)" /> で座標づけた（<InlineMath math="xy" /> 平面への射影の）方程式である。切り口自身の平面内の直交座標は <InlineMath math="(u, v) = (x, y/\cos\beta)" /> であるから、方程式に <InlineMath math="y = v\cos\beta" /> を代入すると <InlineMath math="A = \mathrm{diag}(1, (1 - \tau T^2)\cos^2\beta)" /> で、<InlineMath math="\det A" /> の符号は <InlineMath math="1 - \tau T^2" /> の符号と等しい。拡大行列の行列式は</p>
                <BlockMath math="\det\tilde{A} = (1 - \tau T^2)(-h^2\tau) - (h\tau T)^2 = -h^2\tau \neq 0" />
                <p>（射影の座標での値。<InlineMath math="(u, v)" /> への変換では <InlineMath math="\cos^2\beta" /> 倍されるだけで符号は変わらない）であるから、切り口は非退化である。したがって Corollary 3.1-1 により、<InlineMath math="1 - \tan^2\alpha\tan^2\beta" /> が正、零、負であることに応じて、切り口は楕円型、放物線、双曲線である。<InlineMath math="\tan\alpha\tan\beta < 1" /> は <InlineMath math="\beta < 90° - \alpha" /> と同値であるから、主張を得る。楕円型の場合、切り口は空でない（平面が円錐の片側全体を横切る）。<InlineMath math="\beta = 0" /> のとき <InlineMath math="x^2 + y^2 = h^2\tau" /> は円である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ダンドランの球</h2>

            <p className="leading-relaxed">
                1822 年、ダンドランは次の事実に気づきました。楕円の切り口を与える平面と円錐の両方に接する 2 つの球を考えると、球と平面の接点が楕円の焦点になります。これにより、「焦点からの距離の和が一定」という性質が、円錐の母線の長さとして直接読み取れます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (ダンドランの定理)">
                <p>円錐面と平面 <InlineMath math="\pi" /> の切り口が楕円（<InlineMath math="\beta < 90° - \alpha" />）のとき、円錐面に内接し、かつ <InlineMath math="\pi" /> に接する球が、<InlineMath math="\pi" /> の両側に 1 つずつ存在する。それらと <InlineMath math="\pi" /> の接点を <InlineMath math="F_1, F_2" /> とすると、切り口の曲線上の任意の点 <InlineMath math="P" /> に対し</p>
                <BlockMath math="|PF_1| + |PF_2| = \text{一定}" />
                <p>が成り立つ。すなわち <InlineMath math="F_1, F_2" /> は楕円の焦点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>球の存在：</b>平面を <InlineMath math="z = y\tan\beta + h" />（<InlineMath math="h > 0" />）とする。中心が <InlineMath math="(0, 0, c)" />（<InlineMath math="c > 0" />）の球が円錐面に内接する条件は、半径が <InlineMath math="r = c\sin\alpha" /> であること、平面に接する条件は、中心から平面までの距離 <InlineMath math="|c - h|\cos\beta" /> が <InlineMath math="r" /> に等しいことである。<InlineMath math="c\sin\alpha = (h - c)\cos\beta" /> を解くと <InlineMath math="c_1 = \dfrac{h\cos\beta}{\sin\alpha + \cos\beta} > 0" />、<InlineMath math="c\sin\alpha = (c - h)\cos\beta" /> を解くと <InlineMath math="c_2 = \dfrac{h\cos\beta}{\cos\beta - \sin\alpha} > 0" />（<InlineMath math="\beta < 90° - \alpha" /> より <InlineMath math="\cos\beta > \sin\alpha" />）で、<InlineMath math="c_1 < h < c_2" /> である。中心が平面の下側と上側にあるこの 2 つの球が求めるものである。</p>
                <p><b>距離の和：</b>2 つの球が円錐面に接する円を <InlineMath math="C_1, C_2" /> とする。切り口の点 <InlineMath math="P" /> を通る母線が <InlineMath math="C_1, C_2" /> と交わる点を <InlineMath math="K_1, K_2" /> とする。<InlineMath math="P" /> から球 <InlineMath math="S_1" /> へ引いた 2 つの接線 <InlineMath math="PF_1" />（平面内）と <InlineMath math="PK_1" />（母線）の長さは等しく、<InlineMath math="|PF_1| = |PK_1|" />。同様に <InlineMath math="|PF_2| = |PK_2|" />。球 <InlineMath math="S_1" /> は平面の下側、<InlineMath math="S_2" /> は上側にあるので、母線上で <InlineMath math="P" /> は <InlineMath math="K_1" /> と <InlineMath math="K_2" /> の間にある。したがって</p>
                <BlockMath math="|PF_1| + |PF_2| = |PK_1| + |PK_2| = |K_1K_2|" />
                <p>で、<InlineMath math="|K_1K_2|" /> は 2 つの円 <InlineMath math="C_1, C_2" /> の間の母線の長さであり、円錐面の回転対称性により母線によらず一定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                ダンドランの球は、準線と離心率も与えます。球 <InlineMath math="S_i" /> が円錐面に接する円 <InlineMath math="C_i" /> を含む水平面と、切断面の交線が準線になります。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (準線と離心率)">
                <p>Theorem 3.3-2 の設定で、円 <InlineMath math="C_i" /> を含む水平面と切断面 <InlineMath math="\pi" /> の交線 <InlineMath math="\ell_i" /> は、焦点 <InlineMath math="F_i" /> に対応する準線であり、離心率は次で与えられる。</p>
                <BlockMath math="e = \frac{\sin\beta}{\cos\alpha}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>切り口の点 <InlineMath math="P" /> から <InlineMath math="C_i" /> を含む水平面 <InlineMath math="\Pi_i" /> までの高さを <InlineMath math="k" /> とする。母線 <InlineMath math="PK_i" /> は軸と角 <InlineMath math="\alpha" /> をなすので、その鉛直成分は <InlineMath math="|PK_i|\cos\alpha = k" />、よって <InlineMath math="|PF_i| = |PK_i| = k/\cos\alpha" />。一方、<InlineMath math="\pi" /> は水平面と角 <InlineMath math="\beta" /> をなすので、<InlineMath math="\pi" /> 内で <InlineMath math="P" /> から <InlineMath math="\ell_i" /> までの距離 <InlineMath math="\delta" /> に対し <InlineMath math="k = \delta\sin\beta" />。したがって</p>
                <BlockMath math="\frac{|PF_i|}{\delta} = \frac{k/\cos\alpha}{k/\sin\beta} = \frac{\sin\beta}{\cos\alpha}" />
                <p>は <InlineMath math="P" /> によらない一定値であり、Definition 3.2-1 により <InlineMath math="F_i" /> が焦点、<InlineMath math="\ell_i" /> が準線、<InlineMath math="e = \sin\beta/\cos\alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な円錐と平面で、離心率の値を 2 通りの方法で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.3-2 (離心率の計算)">
                <p><InlineMath math="\alpha = 45°" />、<InlineMath math="\beta = 30°" /> のとき、Corollary 3.3-1 より <InlineMath math="e = \dfrac{1/2}{\sqrt{2}/2} = \dfrac{1}{\sqrt{2}}" /> で楕円である。</p>
                <p>円錐面 <InlineMath math="x^2 + y^2 = z^2" /> と平面 <InlineMath math="z = y/\sqrt{3} + 1" />（<InlineMath math="\tan 30° = 1/\sqrt{3}" />）を実際に計算する。代入して平方完成すると、射影の方程式は</p>
                <BlockMath math="x^2 + \frac{2}{3}\Bigl(y - \frac{\sqrt{3}}{2}\Bigr)^2 = \frac{3}{2}" />
                <p>で、半軸は <InlineMath math="x" /> 方向に <InlineMath math="\sqrt{3/2}" />、<InlineMath math="y" /> 方向に <InlineMath math="3/2" /> である。平面内では傾き方向が <InlineMath math="1/\cos 30° = 2/\sqrt{3}" /> 倍になるので、半軸は <InlineMath math="\sqrt{3}" /> と <InlineMath math="\sqrt{3/2}" /> となり、離心率は <InlineMath math="\sqrt{1 - (3/2)/3} = 1/\sqrt{2}" /> で一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                円錐曲線論の歴史について補足します。
            </p>

            <ContentBox type="remark" title="アポロニウスとダンドラン">
                <p>アポロニウス（紀元前 3〜2 世紀）の『円錐曲線論』は、円錐の切り口として楕円・放物線・双曲線という名前を与え、その性質を総合的に論じました。ダンドランの球（1822）は、アポロニウスの時代から続く円錐曲線論に、焦点を立体的に説明する鮮やかな証明を与えました。双曲線の場合は、2 つの球が平面の同じ側（円錐の上下の葉）にあり、距離の和ではなく差が一定であることが同様に証明できます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円錐面を平面で切ると、平面の傾き <InlineMath math="\beta" /> と半頂角 <InlineMath math="\alpha" /> の大小で楕円・放物線・双曲線が決まる（Theorem 3.3-1）。</li>
                    <li>ダンドランの球の接点が焦点で、距離の和は母線上の 2 点間の距離に等しい（Theorem 3.3-2）。</li>
                    <li>準線は球と円錐の接円を含む平面との交線で、離心率は <InlineMath math="e = \sin\beta/\cos\alpha" /> である（Corollary 3.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
