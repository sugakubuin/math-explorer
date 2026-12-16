import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BasicConservationLaws() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、ネーターの定理（Theorem 6.2-1）を力学系に適用し、物理学の 3 つの基本保存則を導きます。独立変数は時刻 <InlineMath math="t" />、未知関数は一般化座標 <InlineMath math="q = (q_1, \ldots, q_n)" /> で、ラグランジアンを <InlineMath math="L(t, q, \dot{q})" /> と書きます。時間の平行移動、空間の平行移動、回転という 3 種類の対称性が、それぞれエネルギー、運動量、角運動量の保存に対応します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">時間並進とエネルギー保存</h2>

            <p className="leading-relaxed">
                ラグランジアンが時刻を陽に含まなければ、実験をいつ始めても同じ法則に従います。この時間の一様性から、エネルギーの保存が導かれます。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (時間並進対称性とエネルギー)">
                <p><InlineMath math="L = L(q, \dot{q})" /> が <InlineMath math="t" /> を含まないとき、Example 6.1-4 と同様に、時間の平行移動 <InlineMath math="(t, q) \mapsto (t + s, q)" /> で作用は不変である。生成子は <InlineMath math="\xi = 1" />、<InlineMath math="\phi = 0" /> なので、ネーターの定理から <InlineMath math="\displaystyle I = L - \sum_k\dot{q}_kL_{\dot{q}_k}" /> が保存される。符号を変えた</p>
                <BlockMath math="E = \sum_{k=1}^n\dot{q}_kL_{\dot{q}_k} - L" />
                <p>を<b>エネルギー</b>という。<InlineMath math="L = T - V" />、<InlineMath math="\displaystyle T = \sum_k\frac{m_k}{2}\dot{q}_k^2" />、<InlineMath math="V = V(q)" /> では <InlineMath math="\displaystyle \sum_k\dot{q}_kL_{\dot{q}_k} = \sum_km_k\dot{q}_k^2 = 2T" /> なので</p>
                <BlockMath math="E = 2T - (T - V) = T + V" />
                <p>であり、運動エネルギーと位置エネルギーの和が保存される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (時間に依存する系)">
                <p>ばね定数が時間とともに変わる振動子 <InlineMath math="L = \frac{1}{2}\dot{q}^2 - \frac{1}{2}\omega(t)^2q^2" />（<InlineMath math="\omega" /> は <InlineMath math="C^1" /> 級）では、<InlineMath math="E = \frac{1}{2}\dot{q}^2 + \frac{1}{2}\omega^2q^2" /> である。E-L 方程式 <InlineMath math="\ddot{q} = -\omega^2q" /> を使うと</p>
                <BlockMath math="\begin{aligned} \frac{dE}{dt} &= \dot{q}\ddot{q} + \omega\omega'q^2 + \omega^2q\dot{q} \\ &= \omega\omega'q^2 \end{aligned}" />
                <p>であり、<InlineMath math="\omega' \ne 0" /> ならエネルギーは一般に保存されない。時間並進対称性が破れているからである。ブランコをこぐ子どもが振幅を大きくできるのは、この効果（パラメータ励振）による。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">空間並進と運動量保存</h2>

            <p className="leading-relaxed">
                系全体を空間内で平行移動しても力学法則が変わらないこと（空間の一様性）からは、全運動量の保存が導かれます。ここでは独立変数 <InlineMath math="t" /> は動かさず、未知関数だけを動かします。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (2 体問題の運動量)">
                <p>直線上の 2 つの質点が、距離だけに依存する力を及ぼし合うとする。</p>
                <BlockMath math="L = \frac{m_1}{2}\dot{x}_1^2 + \frac{m_2}{2}\dot{x}_2^2 - V(x_1 - x_2)" />
                <p>は、両方を同じだけずらす変換 <InlineMath math="(x_1, x_2) \mapsto (x_1 + s, x_2 + s)" /> で不変である（速度も差 <InlineMath math="x_1 - x_2" /> も変わらない）。生成子は <InlineMath math="\xi = 0" />、<InlineMath math="\phi = (1, 1)" /> なので</p>
                <BlockMath math="I = L_{\dot{x}_1} + L_{\dot{x}_2} = m_1\dot{x}_1 + m_2\dot{x}_2" />
                <p>が保存される。運動方程式 <InlineMath math="m_1\ddot{x}_1 = -V'(x_1 - x_2)" />、<InlineMath math="m_2\ddot{x}_2 = V'(x_1 - x_2)" /> を足すと <InlineMath math="\frac{d}{dt}(m_1\dot{x}_1 + m_2\dot{x}_2) = 0" /> となり、確かに一致する。これは作用・反作用の法則の帰結でもある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転と角運動量保存</h2>

            <p className="leading-relaxed">
                空間に特別な方向がないこと（等方性）からは、角運動量の保存が導かれます。中心力場の質点で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-4 (角運動量とケプラーの第 2 法則)">
                <p>平面内の質点のラグランジアンを <InlineMath math="L = \frac{m}{2}(\dot{x}^2 + \dot{y}^2) - V(r)" />、<InlineMath math="r = \sqrt{x^2 + y^2}" /> とする。原点のまわりの回転</p>
                <BlockMath math="\begin{aligned} x &\mapsto x\cos s - y\sin s, \\ y &\mapsto x\sin s + y\cos s \end{aligned}" />
                <p>では速さも <InlineMath math="r" /> も変わらないので、作用は不変である。生成子は <InlineMath math="\xi = 0" />、<InlineMath math="\phi = (-y, x)" /> なので</p>
                <BlockMath math="I = L_{\dot{x}}\cdot(-y) + L_{\dot{y}}\cdot x = m(x\dot{y} - y\dot{x})" />
                <p>が保存される。これが角運動量 <InlineMath math="\ell" /> で、極座標では <InlineMath math="mr^2\dot{\theta}" />（Example 5.3-1）に等しい。原点と質点を結ぶ線分が単位時間に掃く面積は</p>
                <BlockMath math="\frac{dA}{dt} = \frac{1}{2}(x\dot{y} - y\dot{x}) = \frac{\ell}{2m}" />
                <p>で一定である。これはケプラーの第 2 法則（面積速度一定の法則）である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                3 つの例を通じて、保存則は個別の偶然ではなく、時空の対称性の現れであることがわかります。
            </p>

            <ContentBox type="remark" title="時空の対称性と保存則">
                <p>時間の一様性はエネルギー、空間の一様性は運動量、空間の等方性は角運動量の保存に対応します。相対性理論では、これらにローレンツ変換を加えた対称性が考えられます。場の理論では、場の位相を変える変換（ゲージ対称性）から電荷の保存が導かれます。逆に、ある保存則が破れていれば、対応する対称性が破れていると考えられます（Example 6.3-2）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「例：エネルギー・運動量・角運動量保存」の内容を、次にまとめます。次の第7章では「等周問題と制約付き変分問題」を学びます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L" /> が時刻を含まなければ、エネルギー <InlineMath math="E = \sum\dot{q}_kL_{\dot{q}_k} - L" /> が保存され、<InlineMath math="L = T - V" /> なら <InlineMath math="E = T + V" /> である。</li>
                    <li>時刻に依存する系では、エネルギーは一般に保存されない。</li>
                    <li>系全体の平行移動の対称性から、全運動量が保存される。</li>
                    <li>回転の対称性から角運動量 <InlineMath math="m(x\dot{y} - y\dot{x})" /> が保存され、面積速度が一定になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
