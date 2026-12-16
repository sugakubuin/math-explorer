import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConditionalProbabilityAndBayes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ある事象が起こったという情報を得ると、ほかの事象の起こりやすさの見積もりは変わります。この節では、その変化を条件付き確率として定式化し、乗法定理、全確率の公式、ベイズの定理を導きます。条件付き確率は §4.1 の独立性の定義の出発点であり、Chapter 5 では <InlineMath math="\sigma" />-加法族による条件付き期待値へと一般化されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">条件付き確率と乗法定理</h2>

            <p className="leading-relaxed">
                事象 <InlineMath math="B" /> が起こったとわかれば、考えるべき標本点は <InlineMath math="B" /> の中だけになります。そこで、<InlineMath math="B" /> の確率が 1 になるように確率を正規化し直します。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (条件付き確率)">
                <p><InlineMath math="(\Omega, \mathcal{F}, P)" /> を確率空間とし、<InlineMath math="B \in \mathcal{F}" />、<InlineMath math="P(B) > 0" /> とする。<InlineMath math="A \in \mathcal{F}" /> に対して</p>
                <BlockMath math="P(A \mid B) = \frac{P(A \cap B)}{P(B)}" />
                <p>を、<InlineMath math="B" /> が起こったときの <InlineMath math="A" /> の<b>条件付き確率（conditional probability）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (サイコロの条件付き確率)">
                <p>公正なサイコロで、<InlineMath math="B = \{2, 4, 6\}" />（偶数）、<InlineMath math="A = \{4, 5, 6\}" />（4 以上）とする。<InlineMath math="A \cap B = \{4, 6\}" /> なので</p>
                <BlockMath math="P(A \mid B) = \frac{2/6}{3/6} = \frac{2}{3}" />
                <p>である。条件をつけない確率 <InlineMath math="P(A) = 1/2" /> より大きいのは、偶数の目 3 つのうち 2 つが 4 以上だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                条件付き確率は、事象 <InlineMath math="A" /> の関数として見ると、それ自体が確率測度になっています。したがって、§1.3 で導いた性質はすべて条件付き確率についても成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (条件付き確率は確率測度)">
                <p><InlineMath math="P(B) > 0" /> とする。<InlineMath math="A \mapsto P(A \mid B)" /> は <InlineMath math="(\Omega, \mathcal{F})" /> 上の確率測度であり、<InlineMath math="P(B \mid B) = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \le P(A \cap B) \le P(B)" /> なので、値は <InlineMath math="[0,1]" /> にある。<InlineMath math="P(\Omega \mid B) = P(B)/P(B) = 1" /> であり、同様に <InlineMath math="P(B \mid B) = 1" /> である。<InlineMath math="A_1, A_2, \ldots" /> が互いに素なら、<InlineMath math="A_n \cap B" /> も互いに素で <InlineMath math="\displaystyle (\bigcup_n A_n) \cap B = \bigcup_n (A_n \cap B)" /> なので</p>
                <BlockMath math="P\Big(\bigcup_n A_n \,\Big|\, B\Big) = \sum_n \frac{P(A_n \cap B)}{P(B)} = \sum_n P(A_n \mid B)" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定義の式を書き直すと、積事象の確率を条件付き確率の積として計算する公式が得られます。逐次的に起こる試行の確率を計算するときに便利です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (乗法定理)">
                <p><InlineMath math="P(A_1 \cap \cdots \cap A_{n-1}) > 0" /> とする。このとき</p>
                <BlockMath math="\begin{aligned} &P(A_1 \cap \cdots \cap A_n) \\ &\quad = P(A_1)P(A_2 \mid A_1) \cdots P(A_n \mid A_1 \cap \cdots \cap A_{n-1}) \end{aligned}" />
                <p>が成り立つ。とくに <InlineMath math="P(A \cap B) = P(A \mid B)P(B)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単調性から <InlineMath math="P(A_1 \cap \cdots \cap A_k) \ge P(A_1 \cap \cdots \cap A_{n-1}) > 0" />（<InlineMath math="k \le n - 1" />）なので、右辺の条件付き確率はすべて定義される。<InlineMath math="n = 2" /> のときは定義そのもの <InlineMath math="P(A_1 \cap A_2) = P(A_1)P(A_2 \mid A_1)" /> である。<InlineMath math="n - 1" /> で成り立つとすると、<InlineMath math="C = A_1 \cap \cdots \cap A_{n-1}" /> に対して <InlineMath math="P(C \cap A_n) = P(C)P(A_n \mid C)" /> であり、<InlineMath math="P(C)" /> に帰納法の仮定を代入すれば <InlineMath math="n" /> の場合を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                非復元抽出の確率は、乗法定理を使うと順を追って計算できます。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (非復元抽出)">
                <p>赤玉 3 個と白玉 2 個が入った袋から、玉を戻さずに 2 個続けて取り出す。<InlineMath math="R_k" /> を「<InlineMath math="k" /> 回目に赤玉」とすると、<InlineMath math="P(R_1) = 3/5" /> であり、1 回目に赤を取り出した後は赤 2 個・白 2 個なので <InlineMath math="P(R_2 \mid R_1) = 2/4" /> である。乗法定理より</p>
                <BlockMath math="P(R_1 \cap R_2) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10}" />
                <p>である。組合せで数えても <InlineMath math="\binom{3}{2}/\binom{5}{2} = 3/10" /> となり、一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全確率の公式</h2>

            <p className="leading-relaxed">
                事象の確率を直接計算しにくいとき、起こりうる状況を場合分けし、それぞれの場合の条件付き確率から全体を組み立てることができます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (全確率の公式)">
                <p><InlineMath math="B_1, B_2, \ldots" />（有限個または可算個）を <InlineMath math="\Omega" /> の分割、すなわち互いに素で <InlineMath math="\displaystyle \bigcup_i B_i = \Omega" /> となる事象とし、各 <InlineMath math="P(B_i) > 0" /> とする。任意の事象 <InlineMath math="A" /> に対して</p>
                <BlockMath math="P(A) = \sum_i P(A \mid B_i)P(B_i)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle A = A \cap \Omega = \bigcup_i (A \cap B_i)" /> であり、<InlineMath math="A \cap B_i" /> は互いに素である。<InlineMath math="\sigma" />-加法性と乗法定理（Proposition 1.4-2）から</p>
                <BlockMath math="P(A) = \sum_i P(A \cap B_i) = \sum_i P(A \mid B_i)P(B_i)" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                二段階の試行で、第 1 段階の結果によって第 2 段階の確率が変わる典型例に当てはめてみます。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (2 つの袋)">
                <p>袋 I には赤玉 3 個・白玉 1 個、袋 II には赤玉 1 個・白玉 3 個が入っている。公正なコインを投げて表なら袋 I、裏なら袋 II を選び、選んだ袋から 1 個取り出す。<InlineMath math="B_1" />、<InlineMath math="B_2" /> を袋 I、II を選ぶ事象、<InlineMath math="R" /> を赤玉を取り出す事象とすると、全確率の公式より</p>
                <BlockMath math="P(R) = \frac{3}{4} \cdot \frac{1}{2} + \frac{1}{4} \cdot \frac{1}{2} = \frac{1}{2}" />
                <p>である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベイズの定理</h2>

            <p className="leading-relaxed">
                Example 1.4-3 で赤玉が出たとき、それが袋 I からである確率はどれほどでしょうか。これは原因 <InlineMath math="B_i" /> から結果 <InlineMath math="A" /> への条件付き確率を、結果から原因への条件付き確率に「逆転」させる問題です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (ベイズの定理)">
                <p>Theorem 1.4-1 と同じ仮定のもとで、<InlineMath math="P(A) > 0" /> なら、各 <InlineMath math="j" /> について</p>
                <BlockMath math="P(B_j \mid A) = \frac{P(A \mid B_j)P(B_j)}{\sum_i P(A \mid B_i)P(B_i)}" />
                <p>が成り立つ。<InlineMath math="P(B_j)" /> を<b>事前確率</b>、<InlineMath math="P(B_j \mid A)" /> を<b>事後確率</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>条件付き確率の定義と乗法定理から <InlineMath math="P(B_j \mid A) = P(A \cap B_j)/P(A) = P(A \mid B_j)P(B_j)/P(A)" /> である。分母に全確率の公式（Theorem 1.4-1）を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.4-3 では <InlineMath math="P(B_1 \mid R) = (3/8)/(1/2) = 3/4" /> です。次の例は、ベイズの定理の結果がしばしば直感と食い違うことを示す有名な例です。
            </p>

            <ContentBox type="example" title="Example 1.4-4 (検査の陽性的中率)">
                <p>ある病気の有病率を <InlineMath math="P(D) = 0.01" /> とし、検査の感度（病気のとき陽性になる確率）を <InlineMath math="P(+ \mid D) = 0.99" />、特異度（病気でないとき陰性になる確率）を <InlineMath math="P(- \mid D^c) = 0.95" /> とする。陽性のときに実際に病気である確率は、ベイズの定理より</p>
                <BlockMath math="\begin{aligned} P(D \mid +) &= \frac{0.99 \times 0.01}{0.99 \times 0.01 + 0.05 \times 0.99} \\ &= \frac{0.0099}{0.0594} = \frac{1}{6} \approx 0.167 \end{aligned}" />
                <p>である。検査の精度が高くても、病気でない人が圧倒的に多いため、偽陽性の数（<InlineMath math="0.0495" />）が真陽性の数（<InlineMath math="0.0099" />）を上回るからである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-5 (モンティ・ホール問題)">
                <p>3 つの扉の 1 つの後ろに賞品がある。挑戦者が扉 1 を選ぶと、賞品の位置を知る司会者は、残りの扉のうち外れの扉を 1 つ開ける（両方外れなら等確率で選ぶ）。司会者が扉 3 を開けたとき、扉 2 に変更すべきか。</p>
                <p><InlineMath math="C_i" /> を「賞品が扉 <InlineMath math="i" />」（事前確率 <InlineMath math="1/3" />）、<InlineMath math="O_3" /> を「司会者が扉 3 を開ける」とすると、<InlineMath math="P(O_3 \mid C_1) = 1/2" />、<InlineMath math="P(O_3 \mid C_2) = 1" />、<InlineMath math="P(O_3 \mid C_3) = 0" /> である。ベイズの定理より</p>
                <BlockMath math="P(C_2 \mid O_3) = \frac{1 \cdot \frac{1}{3}}{\frac{1}{2} \cdot \frac{1}{3} + 1 \cdot \frac{1}{3} + 0} = \frac{2}{3}" />
                <p>であり、<InlineMath math="P(C_1 \mid O_3) = 1/3" /> である。したがって扉 2 に変更すべきである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ベイズの定理は、確率を「信念の度合い」とみなして観測で更新する、という統計学の一つの立場の基礎になっています。
            </p>

            <ContentBox type="remark" title="ベイズ統計学への接続">
                <p>ベイズの定理は、事前確率を観測データで事後確率に更新する規則と読めます。未知のパラメータそのものを確率変数とみなし、その分布（事前分布）をデータで更新していく考え方がベイズ統計学です。迷惑メールの判定や機械学習のモデルなど、応用は非常に広範です。パラメータが連続値をとる場合のベイズの定理には密度による条件付け（§5.1、§5.4）が必要で、統計的推測としての扱いは数理統計学で学びます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「条件付き確率とベイズの定理」の内容を、次にまとめます。次の第2章では「確率変数と分布」を学びます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>条件付き確率 <InlineMath math="P(A \mid B) = P(A \cap B)/P(B)" /> は、<InlineMath math="A" /> の関数として確率測度である。</li>
                    <li>乗法定理により、積事象の確率は条件付き確率の積として逐次計算できる。</li>
                    <li>全確率の公式は、分割による場合分けで確率を組み立てる。</li>
                    <li>ベイズの定理は事前確率から事後確率を求め、検査の的中率のような直感に反する結果を説明する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
