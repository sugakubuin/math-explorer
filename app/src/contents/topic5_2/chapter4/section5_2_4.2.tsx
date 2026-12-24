import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WaveEnergyUniqueness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、波動方程式の弱解を、固有関数展開で作りました。この節では、弱解が、ただ一つしかないことを示します。熱方程式では、方程式に <InlineMath math="u" /> をかけるだけで、エネルギー等式が得られました。波動方程式で同じことをするには、方程式に <InlineMath math="u'" /> をかけたいのですが、弱解の <InlineMath math="u''" /> は <InlineMath math="H^{-1}" /> の元にすぎず、<InlineMath math="u'" /> とのペアリングが、そのままでは意味をもちません。</p>

            <p className="leading-relaxed">この困難は、<InlineMath math="u" /> を時間で積分した関数を、テスト関数に使うことで、回避できます。この節の中心は、その証明です。設定は、§4.1 と同じです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解の一意性</h2>

            <ContentBox type="theorem" title="Theorem 4.2-1 (弱解の一意性)">
                <p><InlineMath math="g \in H_0^1" />、<InlineMath math="h \in L^2" />、<InlineMath math="f \in L^2(0, T; L^2)" /> とする。Definition 4.1-1 の弱解は、高々一つである。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。波動方程式では、熱方程式のように、<InlineMath math="u" /> 自身をテスト関数にできません。そこで、時間について <InlineMath math="u" /> を積分した関数 <InlineMath math="\displaystyle v(t) = \int_t^su\, d\tau" /> を、テスト関数にします。すると、最終的に、<InlineMath math="\|u(s)\|^2 + B[v(0), v(0)] = 0" /> という等式が得られ、両項が 0 以上なので、<InlineMath math="u = 0" /> が従います。</p>

            <ContentBox type="proof" title="Proof">
                <p>差をとると、<InlineMath math="f = 0" />、<InlineMath math="g = 0" />、<InlineMath math="h = 0" /> のとき、弱解 <InlineMath math="u" /> が <InlineMath math="u = 0" /> であることを示せばよい。<InlineMath math="0 < s < T" /> を固定し、次で、テスト関数 <InlineMath math="v" /> を定める。</p>
                <BlockMath math="v(t) = \begin{cases}\displaystyle \int_t^su(\tau)\,d\tau & (0 \le t \le s) \\ 0 & (s < t \le T)\end{cases}" />
                <p><InlineMath math="v(t) \in H_0^1" /> で、<InlineMath math="v' = -u" />（<InlineMath math="0 < t < s" />）、<InlineMath math="v(s) = 0" /> である。弱解の方程式に、この <InlineMath math="v" /> を代入して、<InlineMath math="0" /> から <InlineMath math="s" /> まで積分すると、次を得る。</p>
                <BlockMath math="\int_0^s\langle u'', v\rangle\,dt + \int_0^sB[u, v]\,dt = 0" />
                <p>第 1 項を、時間について部分積分する。<InlineMath math="u'(0) = 0" /> と <InlineMath math="v(s) = 0" /> から、境界項は消えて、<InlineMath math="\displaystyle \int_0^s\langle u'', v\rangle\,dt = -\int_0^s(u', v')\,dt = \int_0^s(u', u)\,dt" /> である。ここで、<InlineMath math="u \in H^1(0, T; L^2)" /> なので、<InlineMath math="(u', u) = \dfrac{1}{2}\dfrac{d}{dt}\|u\|^2" /> で、<InlineMath math="u(0) = 0" /> から、これは <InlineMath math="\dfrac{1}{2}\|u(s)\|^2" /> に等しい。</p>
                <p>第 2 項は、<InlineMath math="u = -v'" /> と <InlineMath math="B" /> の対称性から、<InlineMath math="B[u, v] = -B[v', v] = -\dfrac{1}{2}\dfrac{d}{dt}B[v, v]" /> で、<InlineMath math="0" /> から <InlineMath math="s" /> まで積分すると、<InlineMath math="-\dfrac{1}{2}B[v(s), v(s)] + \dfrac{1}{2}B[v(0), v(0)] = \dfrac{1}{2}B[v(0), v(0)]" /> となる。以上より、次を得る。</p>
                <BlockMath math="\frac{1}{2}\|u(s)\|_{L^2}^2 + \frac{1}{2}B[v(0), v(0)] = 0" />
                <p><InlineMath math="B" /> は強圧的なので、<InlineMath math="u(s) = 0" /> である。<InlineMath math="s" /> は任意なので、<InlineMath math="u \equiv 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明の工夫を、具体的な解で確かめます。</p>

            <ContentBox type="example" title="Example 4.2-1 (積分したテスト関数の確認)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" /> で、<InlineMath math="u = \dfrac{1}{\pi}\sin(\pi t)\sin\pi x" />（Example 4.1-1 の、<InlineMath math="g = 0" />、<InlineMath math="h = \sin\pi x" /> の解）を考える。<InlineMath math="u'(0) = h \ne 0" /> なので、証明の計算では、境界項 <InlineMath math="-(u'(0), v(0))" /> が消えず、一般に、次の等式が得られる。</p>
                <BlockMath math="-(h, v(0)) + \frac{1}{2}\|u(s)\|^2 - \frac{1}{2}\|g\|^2 + \frac{1}{2}B[v(0), v(0)] = 0" />
                <p><InlineMath math="s = 1" /> とすると、<InlineMath math="\displaystyle v(t) = \displaystyle \int_t^1u\,d\tau = \dfrac{1 + \cos\pi t}{\pi^2}\sin\pi x" /> で、<InlineMath math="v(0) = \dfrac{2}{\pi^2}\sin\pi x" /> である。<InlineMath math="(h, v(0)) = \dfrac{1}{\pi^2}" />、<InlineMath math="u(1) = 0" />、<InlineMath math="g = 0" />、<InlineMath math="\dfrac{1}{2}B[v(0), v(0)] = \dfrac{1}{2}\cdot\dfrac{4}{\pi^4}\cdot\dfrac{\pi^2}{2} = \dfrac{1}{\pi^2}" /> なので、等式の左辺は <InlineMath math="-\dfrac{1}{\pi^2} + 0 - 0 + \dfrac{1}{\pi^2} = 0" /> となり、確かに成り立つ。<InlineMath math="h = 0" /> のとき、この等式は、<InlineMath math="\dfrac{1}{2}\|u(s)\|^2 + \dfrac{1}{2}B[v(0), v(0)] = 0" /> となる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギーの保存と安定性</h2>

            <p className="leading-relaxed">一意性から、前の節の構成した解が、唯一の弱解であることが分かり、エネルギー保存が、すべての弱解で成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (弱解のエネルギー保存と安定性)">
                <p><InlineMath math="f = 0" /> とする。弱解 <InlineMath math="u" /> は、Theorem 4.1-1 の級数で与えられ、そのエネルギーは、<InlineMath math="E(t) = E(0)" /> である。また、データ <InlineMath math="(g_1, h_1)" />、<InlineMath math="(g_2, h_2)" /> に対する弱解 <InlineMath math="u_1" />、<InlineMath math="u_2" /> の差について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}&\|u_1'(t) - u_2'(t)\|_{L^2}^2 \\ &\quad + B[u_1(t) - u_2(t), u_1(t) - u_2(t)] \\ &= \|h_1 - h_2\|_{L^2}^2 + B[g_1 - g_2, g_1 - g_2]\end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">証明は、短く済みます。Theorem 4.1-1 の級数が弱解で、Theorem 4.2-1 により、それが唯一の弱解だからです。エネルギー保存と安定性は、級数の形から、直接確かめられます。</p>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.1-1 の級数 <InlineMath math="\tilde{u}" /> は、弱解である。Theorem 4.2-1 により、任意の弱解 <InlineMath math="u" /> は <InlineMath math="\tilde{u}" /> に一致する。したがって、エネルギー保存は、Theorem 4.1-2 から従う。線形性により、<InlineMath math="u_1 - u_2" /> は、データ <InlineMath math="(g_1 - g_2, h_1 - h_2)" /> の弱解なので、これに Theorem 4.1-2 を適用すると、安定性の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">初期値の誤差が、時間とともにどう変化するかを、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.2-2 (初期値の誤差の伝わり方)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" /> とし、<InlineMath math="h_1 = h_2 = 0" />、<InlineMath math="g_1 = \sin\pi x" />、<InlineMath math="g_2 = \sin\pi x + \varepsilon\sin 10\pi x" /> とする。差は <InlineMath math="g_1 - g_2 = -\varepsilon\sin 10\pi x" /> で、<InlineMath math="B[g_1 - g_2, g_1 - g_2] = \dfrac{\varepsilon^2(10\pi)^2}{2} = 50\pi^2\varepsilon^2" /> である。Theorem 4.2-2 により、解の差について、<InlineMath math="\|u_1' - u_2'\|^2 + B[u_1 - u_2, u_1 - u_2]" /> は、すべての時刻で <InlineMath math="50\pi^2\varepsilon^2" /> に等しい。この量は、時間とともに増えることも、減ることもない。高い振動数の誤差ほど、勾配の大きさのために、この量は大きくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、波動方程式の弱解の理論の特徴を、確認します。</p>

            <ContentBox type="remark" title="弱解の枠組みの意味と限界">
                <p>Theorem 4.2-1 の証明の工夫は、波動方程式の弱解の一意性を示す標準的な方法です。方程式に <InlineMath math="u'" /> を直接かけられないとき、<InlineMath math="u" /> の時間積分をテスト関数にすることで、<InlineMath math="\|u(s)\|^2" /> を、エネルギーに相当する量で表せることが、鍵でした。同じ方法は、時間に依存しない係数をもつ、他の双曲型方程式にも使えます。係数が時間に依存する場合や、より弱い正則性の場合は、別の工夫が要ります。</p>
                <p>熱方程式との対比も、有益です。熱方程式の一意性は、解が <InlineMath math="L^2" /> に入るという条件だけで、エネルギー法から出ました（Theorem 3.2-2）。波動方程式では、<InlineMath math="H^1 \times L^2" /> という、エネルギー空間での枠組みが、必要でした。これより粗い空間（たとえば <InlineMath math="L^2 \times H^{-1}" />）でも、解の理論は構成できますが、この章では扱いません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、弱解の一意性とデータへの安定性を示しました。これで、波動方程式の初期値境界値問題が、適切に設定されたことになります。次の §4.3 では、波が有限の速さで伝わることを示します。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱解の一意性は、<InlineMath math="\displaystyle v(t) = \int_t^su\,d\tau" /> をテスト関数にして、<InlineMath math="\|u(s)\|^2 + B[v(0), v(0)] = 0" /> を導くことで示される（Theorem 4.2-1）。</li>
                    <li>したがって、Theorem 4.1-1 の級数解が唯一の弱解で、エネルギー保存と、データへの安定性が、すべての弱解で成り立つ（Theorem 4.2-2）。</li>
                    <li>波動方程式の安定性は、エネルギー空間 <InlineMath math="H_0^1 \times L^2" /> での、等式（ノルムが保たれる）である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
