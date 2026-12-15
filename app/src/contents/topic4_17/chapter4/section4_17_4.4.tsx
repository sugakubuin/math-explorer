import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41714 } from '../figures/Figures';

export default function BranchingProcesses() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">1人の先祖から始まる家系は、いつまで続くでしょうか。ゴルトンがこの問いを提起し、ワトソンが母関数を使って研究しました。同じ模型は、中性子の連鎖反応、感染症の広がり、インターネット上の情報の拡散にも現れます。</p>

            <p className="leading-relaxed">ゴルトン＝ワトソン過程の定義と絶滅確率の定理は、確率論で扱った基本事項です（3-7 確率論I の Definition 7.5-2、3-7 確率論I の Theorem 7.5-2）。第 <InlineMath math="n" /> 世代の人数 <InlineMath math="Z_n" /> は、次の世代が現在の人数だけで決まるので、非負整数上のマルコフ連鎖です。この節では、連鎖の目で見直し、平均と分散、そして臨界の場合の精密な漸近形を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">母関数と平均</h2>

            <p className="leading-relaxed">1人の子の数を <InlineMath math="\xi" />、その分布を <InlineMath math="p_k" />、母関数を <InlineMath math="\displaystyle G(s) = \sum_k p_k s^k" />、平均を <InlineMath math="\mu = \mathbb{E}[\xi]" /> とします。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (劣臨界・臨界・優臨界)">
                <p>ガルトン＝ワトソン過程は、<InlineMath math="\mu < 1" /> のとき<b>劣臨界</b>（subcritical）、<InlineMath math="\mu = 1" /> のとき<b>臨界</b>（critical）、<InlineMath math="\mu > 1" /> のとき<b>優臨界</b>（supercritical）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (0人か2人の場合)">
                <p>子が <InlineMath math="0" /> 人か <InlineMath math="2" /> 人で、<InlineMath math="2" /> 人の確率が <InlineMath math="a" /> なら <InlineMath math="\mu = 2a" /> である。<InlineMath math="a = 1/2" /> が臨界で、3-7 確率論I の Theorem 7.5-2 より絶滅確率は <InlineMath math="a \leq 1/2" /> で <InlineMath math="1" />、<InlineMath math="a > 1/2" /> で <InlineMath math="(1-a)/a" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">世代の母関数は、合成で表せます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (世代の母関数とモーメント)">
                <p><InlineMath math="G_n" /> を <InlineMath math="Z_n" /> の母関数とする。</p>
                <p className="mt-2">(1) <InlineMath math="G_{n+1}(s) = G_n(G(s))" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{E}[Z_n] = \mu^n" /> である。</p>
                <p className="mt-2">(3) 子の数の分散 <InlineMath math="\sigma^2" /> が有限で <InlineMath math="\mu = 1" /> ならば、<InlineMath math="Z_n" /> の分散は <InlineMath math="n \sigma^2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z_{n+1}" /> は <InlineMath math="Z_n" /> 個の独立な <InlineMath math="\xi" /> の和だから、3-7 確率論I の Proposition 7.5-1 より (1) が従う。<InlineMath math="Z_n" /> で条件付けると、平均は <InlineMath math="\mu Z_n" />、分散は <InlineMath math="\sigma^2 Z_n" /> である。期待値をとると (2) が従う。分散は、条件付き分散の期待値と条件付き平均の分散の和だから、<InlineMath math="\mu = 1" /> では1世代ごとに <InlineMath math="\sigma^2" /> ずつ増える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平均が一定でも分散が増えることは、臨界の場合の特徴をよく表しています。</p>

            <ContentBox type="example" title="Example 4.4-2 (臨界の場合の平均と分散)">
                <p>子が <InlineMath math="0" /> 人か <InlineMath math="2" /> 人で確率が半々なら、<InlineMath math="\mathbb{E}[Z_n] = 1" />、分散は <InlineMath math="n" /> である。多くの家系は絶え、残った少数の家系が大きくなる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界性と絶滅</h2>

            <p className="leading-relaxed">まず、中間の状態にとどまり続けることはないことを示します。</p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (絶滅か爆発)">
                <p><InlineMath math="p_1 \neq 1" /> とする。確率1で、<InlineMath math="Z_n" /> はある時刻以後 <InlineMath math="0" /> であるか、<InlineMath math="Z_n \to \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="k \geq 1" /> が一時的であることを示す。<InlineMath math="p_0 > 0" /> なら、<InlineMath math="k" /> から確率 <InlineMath math="p_0^k" /> で吸収状態 <InlineMath math="0" /> に移り、戻れない。<InlineMath math="p_0 = 0" /> なら人数は減らず、確率が正で <InlineMath math="k" /> より大きくなって戻らない。一時的な状態への訪問は有限回だから、有限個の正の値を無限回とることはない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">劣臨界では、生き残る確率は指数的に小さくなります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (劣臨界の減衰)">
                <p><InlineMath math="\mu < 1" /> ならば <InlineMath math="\mathbb{P}(Z_n > 0) \leq \mu^n" /> である。また、子孫の総数の期待値は <InlineMath math="1/(1-\mu)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z_n \geq 1" /> の指示関数は <InlineMath math="Z_n" /> 以下だから、<InlineMath math="\mathbb{P}(Z_n > 0) \leq \mathbb{E}[Z_n] = \mu^n" /> である。総数は <InlineMath math="\displaystyle \sum_n Z_n" /> で、単調収束定理より期待値は等比級数の和になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">臨界の場合も必ず絶滅しますが、減衰はずっと遅くなります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (臨界の生存確率)">
                <p><InlineMath math="\mu = 1" />、<InlineMath math="0 < \sigma^2 < \infty" /> とする。<InlineMath math="n \to \infty" /> で次が成り立つ。</p>
                <BlockMath math="\mathbb{P}(Z_n > 0) \sim \frac{2}{\sigma^2 n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u_n = \mathbb{P}(Z_n > 0) = 1 - G_n(0)" /> は、3-7 確率論I の Theorem 7.5-2 より <InlineMath math="0" /> に収束する。<InlineMath math="G(1) = 1" />、<InlineMath math="G'(1) = 1" />、<InlineMath math="G''(s) \uparrow \sigma^2" />（<InlineMath math="s \uparrow 1" />）だから、テイラーの定理より</p>
                <BlockMath math="G(s) = s + \Bigl( \frac{\sigma^2}{2} + o(1) \Bigr) (1-s)^2" />
                <p className="mt-2">である。よって <InlineMath math="s \to 1" /> で</p>
                <BlockMath math="\frac{1}{1 - G(s)} - \frac{1}{1 - s} \to \frac{\sigma^2}{2}" />
                <p className="mt-2">となる。<InlineMath math="s = G_n(0)" /> とすると <InlineMath math="G(s) = G_{n+1}(0)" /> だから、<InlineMath math="1/u_{n+1} - 1/u_n \to \sigma^2/2" /> である。差の平均も同じ値に収束するので、<InlineMath math="1/(n u_n) \to \sigma^2/2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">母関数の反復が計算できる例で、定理を確かめます。</p>

            <ContentBox type="example" title="Example 4.4-3 (幾何分布の子の数)">
                <p><InlineMath math="p_k = 2^{-(k+1)}" /> なら <InlineMath math="G(s) = 1/(2-s)" />、<InlineMath math="\mu = 1" />、<InlineMath math="\sigma^2 = 2" /> である。帰納法により</p>
                <BlockMath math="G_n(s) = \frac{n - (n-1) s}{n + 1 - n s}" />
                <p className="mt-2">となる。<InlineMath math="\mathbb{P}(Z_n > 0) = 1/(n+1)" /> で、定理の <InlineMath math="1/n" /> に合う。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>母関数の反復による絶滅確率の計算。曲線と対角線の最小の交点が絶滅確率である。</>}>
                <Fig41714 />
            </Figure>

            <p className="leading-relaxed">図のように、<InlineMath math="s = 0" /> から <InlineMath math="G" /> を繰り返し適用すると、最小の不動点に近づきます。臨界の場合は、曲線が対角線に接するので、近づき方が非常に遅くなります。</p>

            <ContentBox type="remark" title="感染症の基本再生産数">
                <p>感染症の初期の広がりは分枝過程で近似でき、<InlineMath math="\mu" /> は1人の感染者が直接うつす人数の平均、基本再生産数にあたります。<InlineMath math="\mu" /> が1より大きいかどうかが、流行が起こりうるかの境目です。ただし <InlineMath math="\mu > 1" /> でも、初期に偶然途絶える確率は正です。</p>
            </ContentBox>

            <p className="leading-relaxed">臨界の場合は、絶滅は確実なのに、絶滅までの世代数の期待値は無限大です。生存確率が世代に反比例するので、その和が発散するからです。再帰的だが平均再帰時間が無限大という、第2章の零再帰性と似た現象です。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第 <InlineMath math="n" /> 世代の母関数は <InlineMath math="G" /> の <InlineMath math="n" /> 回の合成で、平均は <InlineMath math="\mu^n" /> である。</li>
                    <li>世代人数は、確率1で <InlineMath math="0" /> になるか無限大に発散する。</li>
                    <li>臨界の場合、生存確率は <InlineMath math="2/(\sigma^2 n)" /> に漸近する（Theorem 4.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
