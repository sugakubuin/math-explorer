import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function OneTimePadAndPerfectSecrecy() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">完全秘匿な暗号は、実際に存在するのでしょうか。1 文字のシーザー暗号は、完全秘匿でした（Example 1.3-3）。これを、平文の全体に使えるようにしたものが、1917 年にヴァーナムが考案した、ワンタイムパッド（one-time pad）です。この暗号は、極めて単純でありながら、完全秘匿であることが証明できる、数少ない暗号の 1 つです。</p>

            <p className="leading-relaxed">しかしワンタイムパッドには、実用上の大きな欠点があります。鍵が、平文と同じ長さを必要とし、しかも 1 回しか使えないのです。この節では、まずワンタイムパッドの完全秘匿性を示し、次に、これは偶然ではなく、完全秘匿性のために避けられない性質であることを、シャノンの定理として証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワンタイムパッド</h2>

            <p className="leading-relaxed">ビット列を扱うので、2 つのビット列の各位置の和を、2 を法としてとる演算 XOR（排他的論理和）を使います。記号は <InlineMath math="\oplus" /> で、<InlineMath math="0 \oplus 0 = 1 \oplus 1 = 0" />、<InlineMath math="0 \oplus 1 = 1 \oplus 0 = 1" /> です。同じ列を 2 回 XOR すると元に戻ります。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (ワンタイムパッド)">
                <p>正の整数 <InlineMath math="n" /> に対して、<InlineMath math="\mathcal{M} = \mathcal{K} = \mathcal{C} = \{0, 1\}^n" /> とする。<b>ワンタイムパッド（one-time pad）</b>は、次の暗号方式である。</p>
                <BlockMath math="\begin{aligned} \mathrm{Gen} &: \{0, 1\}^n \text{ から一様に } k \text{ を選ぶ} \\ \mathrm{Enc}_k(m) &= m \oplus k \\ \mathrm{Dec}_k(c) &= c \oplus k \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (8 ビットのワンタイムパッド)">
                <p><InlineMath math="n = 8" />、平文 <InlineMath math="m = 01101001" />、鍵 <InlineMath math="k = 10110010" /> とする。各位置の XOR をとると、</p>
                <BlockMath math="\begin{aligned} m &= 01101001 \\ k &= 10110010 \\ c = m \oplus k &= 11011011 \end{aligned}" />
                <p>である。復号は <InlineMath math="c \oplus k = 11011011 \oplus 10110010 = 01101001 = m" /> で、平文に戻る。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>Example 1.4-1 のワンタイムパッド。平文 <InlineMath math="m = 01101001" /> と鍵 <InlineMath math="k = 10110010" /> の各ビットの XOR で、暗号文 <InlineMath math="c = 11011011" /> が得られる。鍵のビットが 1 の位置（赤）では、平文のビットが反転する。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">図のように、鍵が 1 の位置では平文のビットが反転し、0 の位置ではそのままです。鍵が一様に選ばれるので、各位置で反転するかしないかが、確率 1/2 で決まります。このことから、暗号文は平文について何も教えなくなります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ワンタイムパッドの完全秘匿性)">
                <p>ワンタイムパッドは、正確性をもち、完全秘匿である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正確性は、<InlineMath math="\mathrm{Dec}_k(\mathrm{Enc}_k(m)) = (m \oplus k) \oplus k = m" /> による。</p>
                <p className="mt-2">完全秘匿性を、Lemma 1.3-1 を使って示す。平文 <InlineMath math="m" /> と暗号文 <InlineMath math="c" /> を任意にとる。<InlineMath math="m \oplus k = c" /> となる鍵 <InlineMath math="k" /> は、<InlineMath math="k = m \oplus c" /> のただ 1 つである。鍵は一様なので、Proposition 1.2-2 より</p>
                <BlockMath math="\Pr[\mathrm{Enc}_K(m) = c] = \frac{1}{2^n}" />
                <p>で、この値は <InlineMath math="m" /> によらない。したがって、任意の <InlineMath math="m_0, m_1" /> について <InlineMath math="\Pr[\mathrm{Enc}_K(m_0) = c] = \Pr[\mathrm{Enc}_K(m_1) = c]" /> が成り立ち、Lemma 1.3-1 から完全秘匿である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、「どの暗号文も、どの平文からも、ちょうど 1 つの鍵で到達できる」ことに基づいています。これを具体的に見てみましょう。暗号文を受け取った人は、鍵を知らなければ、どの平文も同じように可能性があると考えざるをえません。</p>

            <ContentBox type="example" title="Example 1.4-2 (すべての平文が同じ資格をもつ)">
                <p>Example 1.4-1 の暗号文 <InlineMath math="c = 11011011" /> を、鍵を知らない人が見たとする。平文の候補 <InlineMath math="m' = 00000000" /> に対応する鍵は <InlineMath math="m' \oplus c = 11011011" />、候補 <InlineMath math="m' = 11111111" /> に対応する鍵は <InlineMath math="00100100" />、候補 <InlineMath math="m' = 01010101" /> に対応する鍵は <InlineMath math="10001110" /> である。どの 8 ビット列 <InlineMath math="m'" /> にも、ちょうど 1 つの鍵 <InlineMath math="m' \oplus c" /> が対応し、すべての鍵は同じ確率 <InlineMath math="2^{-8}" /> で選ばれるので、暗号文だけからは、どの候補も区別できない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鍵長の下界</h2>

            <p className="leading-relaxed">ワンタイムパッドの鍵は、平文と同じ長さです。もっと短い鍵で完全秘匿な暗号は作れないのでしょうか。次の定理は、それが不可能であることを示します。完全秘匿性という強い安全性には、鍵が平文の個数以上の「選択の自由」をもつことが、避けられない代償になるのです。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (シャノンの定理：鍵空間の大きさ)">
                <p>暗号方式 <InlineMath math="\Pi" /> が完全秘匿ならば、</p>
                <BlockMath math="|\mathcal{K}| \ge |\mathcal{M}|" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\mathcal{K}| < |\mathcal{M}|" /> と仮定して矛盾を導く。平文 <InlineMath math="M" /> を <InlineMath math="\mathcal{M}" /> 上の一様分布に従うとする。鍵 <InlineMath math="k_0" /> と平文 <InlineMath math="m_0" /> を 1 つずつ選び、<InlineMath math="c = \mathrm{Enc}_{k_0}(m_0)" /> とおくと、<InlineMath math="\Pr[C = c] > 0" /> である。</p>
                <p className="mt-2">暗号文 <InlineMath math="c" /> を、ある鍵で復号して得られる平文の集合を <InlineMath math="\mathcal{M}(c) = \{ \mathrm{Dec}_k(c) : k \in \mathcal{K} \}" /> とおく。この集合の元の個数は高々 <InlineMath math="|\mathcal{K}|" /> で、<InlineMath math="|\mathcal{M}|" /> より小さいので、<InlineMath math="m' \notin \mathcal{M}(c)" /> となる平文 <InlineMath math="m'" /> が存在する。ある鍵 <InlineMath math="k" /> で <InlineMath math="\mathrm{Enc}_k(m') = c" /> ならば、正確性から <InlineMath math="m' = \mathrm{Dec}_k(c) \in \mathcal{M}(c)" /> となって矛盾するので、<InlineMath math="m'" /> を暗号化して <InlineMath math="c" /> になることはない。よって <InlineMath math="\Pr[C = c \mid M = m'] = 0" /> で、ベイズの定理より <InlineMath math="\Pr[M = m' \mid C = c] = 0" /> である。一方、<InlineMath math="\Pr[M = m'] = 1/|\mathcal{M}| > 0" /> なので、完全秘匿性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、実用上の重い制約を表しています。鍵の長さが、安全に送れる平文の長さの下限になるからです。</p>

            <ContentBox type="example" title="Example 1.4-3 (大きなファイルの完全秘匿な暗号化)">
                <p>1 GB のファイルを、完全秘匿に暗号化するとする。ファイルを <InlineMath math="n = 8 \times 10^9" /> ビットの列とみて、平文空間を <InlineMath math="\{0, 1\}^n" /> とすると、Theorem 1.4-2 より、鍵空間の大きさは <InlineMath math="2^n" /> 以上である。鍵が <InlineMath math="n" /> ビット以上、すなわち約 1 GB 以上必要になる。この鍵をあらかじめ安全に相手に渡す方法があるなら、そのときにファイルそのものを渡せばよいので、完全秘匿性を目指すと、鍵の受け渡しという同じ問題が残る。</p>
            </ContentBox>

            <p className="leading-relaxed">では、鍵の個数を丁度 <InlineMath math="|\mathcal{M}|" /> に抑えた場合、どのような暗号が完全秘匿になるでしょうか。次の定理は、それがワンタイムパッドと同じ構造をもつものに限られることを述べています。</p>

            <ContentBox type="theorem" title="Theorem 1.4-3 (シャノンの定理：完全秘匿性の特徴づけ)">
                <p>暗号化が決定的で、<InlineMath math="|\mathcal{M}| = |\mathcal{K}| = |\mathcal{C}|" /> であり、各暗号文 <InlineMath math="c \in \mathcal{C}" /> がある鍵と平文から到達できる暗号方式が、完全秘匿であることは、次の 2 つが成り立つことと同値である。</p>
                <p>(1) 鍵生成 <InlineMath math="\mathrm{Gen}" /> は、<InlineMath math="\mathcal{K}" /> から一様に鍵を選ぶ。</p>
                <p>(2) 任意の <InlineMath math="m \in \mathcal{M}" />、<InlineMath math="c \in \mathcal{C}" /> に対して、<InlineMath math="\mathrm{Enc}_k(m) = c" /> となる鍵 <InlineMath math="k \in \mathcal{K}" /> がちょうど 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇐) (1)、(2) から、任意の <InlineMath math="m, c" /> について <InlineMath math="\Pr[\mathrm{Enc}_K(m) = c] = 1/|\mathcal{K}|" /> である。これは <InlineMath math="m" /> によらないので、Lemma 1.3-1 から完全秘匿である。</p>
                <p className="mt-2">(⇒) 完全秘匿とする。まず (2) を示す。平文 <InlineMath math="m" /> を固定し、写像 <InlineMath math="k \mapsto \mathrm{Enc}_k(m)" /> を考える。ある <InlineMath math="c" /> がこの写像の像に入らなければ、<InlineMath math="\Pr[\mathrm{Enc}_K(m) = c] = 0" /> である。Lemma 1.3-1 から、すべての平文 <InlineMath math="m'" /> で <InlineMath math="\Pr[\mathrm{Enc}_K(m') = c] = 0" /> となり、<InlineMath math="c" /> に到達できる鍵と平文の組がないことになって、仮定に反する。したがって、この写像は全射である。<InlineMath math="|\mathcal{K}| = |\mathcal{C}|" /> なので、全単射であり、各 <InlineMath math="c" /> に対して、<InlineMath math="\mathrm{Enc}_k(m) = c" /> となる鍵がちょうど 1 つ存在する。これを <InlineMath math="k_{m,c}" /> と書く。</p>
                <p className="mt-2">次に (1) を示す。暗号文 <InlineMath math="c" /> を固定し、写像 <InlineMath math="m \mapsto k_{m,c}" /> を考える。<InlineMath math="k_{m,c} = k_{m',c}" /> ならば、正確性から <InlineMath math="m = \mathrm{Dec}_{k}(c) = m'" /> なので、この写像は単射である。<InlineMath math="|\mathcal{M}| = |\mathcal{K}|" /> から全単射で、すべての鍵が <InlineMath math="k_{m,c}" /> の形に書ける。<InlineMath math="\Pr[K = k_{m,c}] = \Pr[\mathrm{Enc}_K(m) = c]" /> で、Lemma 1.3-1 から、右辺は <InlineMath math="m" /> によらない値 <InlineMath math="q_c" /> である。したがって、すべての鍵の確率が <InlineMath math="q_c" /> で等しく、鍵は一様に選ばれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、鍵の一様性と、「各 <InlineMath math="(m, c)" /> に鍵がちょうど 1 つ」という条件の、どちらが欠けても完全秘匿性が崩れることが分かります。小さな例で、それぞれ確かめます。</p>

            <ContentBox type="example" title="Example 1.4-4 (条件 (1)、(2) が崩れる例)">
                <p>(1) が崩れる例：<InlineMath math="\mathcal{M} = \mathcal{K} = \mathcal{C} = \mathbb{Z}_3" />、<InlineMath math="\mathrm{Enc}_k(m) = m + k \bmod 3" /> とし、鍵の分布を <InlineMath math="\Pr[K = 0] = 1/2" />、<InlineMath math="\Pr[K = 1] = \Pr[K = 2] = 1/4" /> とする。(2) は成り立つが、暗号文 0 になる確率は、平文 0 では <InlineMath math="\Pr[K = 0] = 1/2" />、平文 1 では <InlineMath math="\Pr[K = 2] = 1/4" /> で異なり、Lemma 1.3-1 より完全秘匿でない。</p>
                <p className="mt-2">(2) が崩れる例：<InlineMath math="\mathcal{M} = \mathcal{K} = \mathcal{C} = \mathbb{Z}_3" />、<InlineMath math="\mathrm{Enc}_k(m) = m" />（鍵を使わない）とする。鍵が一様でも、<InlineMath math="(m, c) = (0, 0)" /> に対して 3 つの鍵がすべて条件を満たし、<InlineMath math="(m, c) = (0, 1)" /> には鍵が存在しない。暗号文 <InlineMath math="c" /> が平文 <InlineMath math="c" /> をそのまま教えるので、完全秘匿でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鍵の使い回し</h2>

            <p className="leading-relaxed">ワンタイムパッドという名前の「ワンタイム」は、鍵を 1 回しか使ってはならないことを表しています。この制限が必要な理由を、具体的に確かめます。実際には、鍵の再利用によって、完全秘匿性が失われるだけでなく、平文の情報がはっきりと漏れます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (鍵を 2 回使うと平文の XOR が漏れる)">
                <p>ワンタイムパッドで、同じ鍵 <InlineMath math="k" /> を使って 2 つの平文 <InlineMath math="m_1, m_2" /> を暗号化し、<InlineMath math="c_1 = m_1 \oplus k" />、<InlineMath math="c_2 = m_2 \oplus k" /> を得たとき、</p>
                <BlockMath math="c_1 \oplus c_2 = m_1 \oplus m_2" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>XOR は可換かつ結合的で、<InlineMath math="k \oplus k = 0" /> である。したがって、<InlineMath math="c_1 \oplus c_2 = (m_1 \oplus k) \oplus (m_2 \oplus k) = m_1 \oplus m_2 \oplus (k \oplus k) = m_1 \oplus m_2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.4-5 (2 つの平文を同じ鍵で暗号化する)">
                <p>Example 1.4-1 と同じ鍵 <InlineMath math="k = 10110010" /> で、平文 <InlineMath math="m_1 = 01101001" /> と <InlineMath math="m_2 = 01100001" /> を暗号化すると、<InlineMath math="c_1 = 11011011" />、<InlineMath math="c_2 = 11010011" /> である。盗聴者が 2 つの暗号文の XOR を計算すると、</p>
                <BlockMath math="c_1 \oplus c_2 = 00001000 = m_1 \oplus m_2" />
                <p>が得られる。これは、2 つの平文が、ちょうど 5 番目のビットだけで異なることを教える。もし一方の平文の一部（たとえば、定型の挨拶文）が推測できれば、他方の対応する部分も復元できる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="冷戦期のヴェノナ計画と鍵の再利用">
                <p>ワンタイムパッドを正しく使えば、解読は原理的に不可能ですが、実際の運用では、鍵を 1 回だけ使う規則を守り続けるのが難しいです。第二次世界大戦中から冷戦期にかけて、米国が行った、ヴェノナ（VENONA）計画とよばれる解読は、ソ連の通信で、本来は 1 回しか使わないはずの鍵が、複数の通信で重複して使われていたことが、手がかりの 1 つになったと知られています。</p>
                <p className="mt-2">鍵の再利用が、Proposition 1.4-1 のような関係式を与えるため、暗号文どうしの組み合わせから、平文の情報が得られたのです。完全秘匿性は、定義された条件のもとでだけ成り立つ強い保証で、運用の誤りまでは守ってくれません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、完全秘匿性は、ワンタイムパッドという具体的な形で実現できる一方で、平文と同じ長さの鍵を毎回新しく用意する必要があるという、避けられない制約をもつことが分かりました。この制約を、どのように緩めるかが、次の節からの課題です。その答えが、攻撃者の計算能力に制限を置く、計算量的安全性です。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ワンタイムパッドは、鍵との XOR で暗号化し、完全秘匿である（Definition 1.4-1、Theorem 1.4-1）。</li>
                    <li>完全秘匿な暗号方式では、鍵の個数が平文の個数以上でなければならない（Theorem 1.4-2）。</li>
                    <li><InlineMath math="|\mathcal{M}| = |\mathcal{K}| = |\mathcal{C}|" /> のとき、完全秘匿であることは、鍵が一様で、各 <InlineMath math="(m, c)" /> に鍵がちょうど 1 つあることと同値（Theorem 1.4-3）。</li>
                    <li>鍵を 2 回使うと、暗号文の XOR が平文の XOR に等しくなり、情報が漏れる（Proposition 1.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
