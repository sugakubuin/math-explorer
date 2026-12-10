import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeierstrassZetaFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="\wp" /> を積分すると、格子点に1位の極をもつ関数が得られます。1位の極1つの楕円関数は存在しないので、この関数は周期関数ではありません。本節では、周期からのずれがどのように現れるかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義</h2>

            <ContentBox type="definition" title={<span>Definition 4.1-1 (ワイエルシュトラスの <InlineMath math="\zeta" /> 関数)</span>}>
                <p>格子 <InlineMath math="\Lambda" /> に対し、次の級数で定まる関数を<b>ワイエルシュトラスの <InlineMath math="\zeta" /> 関数</b>という。リーマンのゼータ関数とは別の関数である。</p>
                <BlockMath math="\zeta(z) = \frac1z + {\sum}'\left( \frac{1}{z - \omega} + \frac1\omega + \frac{z}{\omega^2}\right)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (項の大きさ)">
                <p>括弧の中を通分すると <InlineMath math="z^2/(\omega^2(z - \omega))" /> になる。<InlineMath math="|\omega|" /> が大きいとき大きさは <InlineMath math="O(|\omega|^{-3})" /> なので、Lemma 3.1-1 より級数はコンパクト集合上で絶対一様収束する。</p>
            </ContentBox>
            <p className="leading-relaxed">項別に微分すると、<InlineMath math="\wp" /> との関係が見えます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (基本性質)">
                <p><InlineMath math="\zeta" /> は奇の有理型関数で、格子点に留数 <InlineMath math="1" /> の1位の極をもち、次を満たす。</p>
                <BlockMath math="\zeta'(z) = -\wp(z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>収束は Example 4.1-1 による。項別微分すると</p>
                <BlockMath math="\zeta'(z) = -\frac1{z^2} - {\sum}'\left(\frac{1}{(z - \omega)^2} - \frac1{\omega^2}\right)" />
                <p>となり、<InlineMath math="-\wp(z)" /> に等しい。奇関数であることは、<InlineMath math="\omega" /> を <InlineMath math="-\omega" /> に置き換えればわかる。極と留数は級数の形から読み取れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">擬周期性</h2>

            <ContentBox type="theorem" title="Theorem 4.1-1 (擬周期性)">
                <p>定数 <InlineMath math="\eta_1, \eta_2" /> が存在して、次が成り立つ。</p>
                <BlockMath math="\zeta(z + \omega_j) = \zeta(z) + \eta_j \quad (j = 1, 2)" />
                <p>さらに定数は次で与えられる。</p>
                <BlockMath math="\eta_j = 2\,\zeta\left(\frac{\omega_j}{2}\right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\zeta(z + \omega_j) - \zeta(z)" /> の導関数は <InlineMath math="-\wp(z + \omega_j) + \wp(z) = 0" /> なので定数 <InlineMath math="\eta_j" /> である。<InlineMath math="z = -\omega_j/2" /> を代入し、奇関数であることを使うと <InlineMath math="\eta_j = 2\zeta(\omega_j/2)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\eta_j" /> を<b>周期の定数</b>、または擬周期といいます。一般の周期については <InlineMath math="\zeta(z + m\omega_1 + n\omega_2) = \zeta(z) + m\eta_1 + n\eta_2" /> です。</p>

            <ContentBox type="example" title="Example 4.1-2 (同次性)">
                <p>定義の級数より <InlineMath math="\zeta(\alpha z; \alpha\Lambda) = \alpha^{-1}\zeta(z; \Lambda)" /> である。正方格子では <InlineMath math="\Lambda = i\Lambda" /> なので <InlineMath math="\zeta(iz) = -i\zeta(z)" /> となり、<InlineMath math="\eta_2 = -i\eta_1" /> を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分分数による表示</h2>
            <p className="leading-relaxed"><InlineMath math="\zeta" /> とその導関数は、指定した主要部を作る部品になります。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (主要部による表示)">
                <p>楕円関数 <InlineMath math="f" /> の、格子を法とする極を <InlineMath math="a_k" />、そこでの主要部を <InlineMath math="\displaystyle \sum_{m \ge 1}c_{km}(z - a_k)^{-m}" /> とする。ある定数 <InlineMath math="C" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} f(z) &= C + \sum_kc_{k1}\,\zeta(z - a_k) \\ &\quad + \sum_k\sum_{m \ge 2} \frac{(-1)^mc_{km}}{(m-1)!}\,\wp^{(m-2)}(z - a_k) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺の和を <InlineMath math="S" /> とする。<InlineMath math="\wp^{(m-2)}(z)" /> の主要部は <InlineMath math="(-1)^m(m-1)!\,z^{-m}" /> なので、<InlineMath math="S" /> の主要部は <InlineMath math="f" /> と一致する。<InlineMath math="\wp" /> の導関数は周期的である。<InlineMath math="\zeta" /> の項は周期 <InlineMath math="\omega_j" /> で <InlineMath math="\displaystyle \eta_j\sum_kc_{k1}" /> だけ変化するが、Theorem 2.4-2 より留数の和 <InlineMath math="\displaystyle \sum_kc_{k1}" /> は <InlineMath math="0" /> である。よって <InlineMath math="S" /> は楕円関数で、<InlineMath math="f - S" /> は極をもたないので定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この表示は、楕円関数を積分するときに便利です。</p>

            <ContentBox type="example" title="Example 4.1-3 (積分の計算)">
                <p><InlineMath math="a \not\equiv 0" /> とする。<InlineMath math="f" /> が <InlineMath math="0" /> に留数 <InlineMath math="-1" />、<InlineMath math="a" /> に留数 <InlineMath math="1" /> の1位の極だけをもつなら、<InlineMath math="f = C + \zeta(z - a) - \zeta(z)" /> である。原始関数は、次節以降の <InlineMath math="\sigma" /> 関数の対数で書ける。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="第二種の積分">
                <p><InlineMath math="\zeta" /> は <InlineMath math="\wp" /> の原始関数なので、第二種楕円積分にあたります。第二種の積分は周期を回ると定数だけ増え、その増分が <InlineMath math="\eta_j" /> です。第一種の周期 <InlineMath math="\omega_j" /> と第二種の周期 <InlineMath math="\eta_j" /> の間には、次節の著しい関係があります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\zeta" /> は格子点に留数 <InlineMath math="1" /> の極をもち、<InlineMath math="\zeta' = -\wp" /> である（Definition 4.1-1、Proposition 4.1-1）。</li>
                    <li>周期を足すと定数 <InlineMath math="\eta_j" /> だけ増える（Theorem 4.1-1）。</li>
                    <li>任意の楕円関数は <InlineMath math="\zeta" />、<InlineMath math="\wp" /> とその導関数の和で書ける（Theorem 4.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
