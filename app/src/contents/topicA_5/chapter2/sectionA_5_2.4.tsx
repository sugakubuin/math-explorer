import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function ArithmeticAndUniversalCoding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ハフマン符号は、記号ごとに符号語を割り当てるので、確率の偏りが大きいと、1 ビットの無駄が目立ちました。また、ハフマン符号を作るには、情報源の確率分布を、あらかじめ知っている必要があります。この節では、この 2 つの弱点を、それぞれ解決する方法を調べます。</p>

            <p className="leading-relaxed">1 つ目は、算術符号です。系列全体を、区間 <InlineMath math="[0, 1)" /> の中の小さな区間に対応させ、その区間を特定するのに必要なビット数で符号化します。記号ごとに端数が出ないので、1 ビットの無駄は、系列全体で 2 ビットに圧縮されます。2 つ目は、情報源の分布を知らなくても、使うだけでエントロピーに近い圧縮を達成する普遍符号で、その代表であるレンペル＝ジフ符号を、独立同分布の情報源について、評価します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">算術符号</h2>

            <p className="leading-relaxed">記号の集合に順序を入れておきます。長さ <InlineMath math="n" /> の系列 <InlineMath math="x^n" /> に対して、辞書式順序で <InlineMath math="x^n" /> より前の系列の確率の和を <InlineMath math="F(x^n)" /> とすると、区間 <InlineMath math="[F(x^n), F(x^n) + p(x^n))" /> の長さは、ちょうど <InlineMath math="p(x^n)" /> で、異なる系列の区間は、互いに交わりません。この区間を、「記号を 1 つ読むたびに、区間を記号の確率に比例して分割する」という操作で、順に絞り込んで求めます。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (算術符号)">
                <p>独立同分布の情報源の長さ <InlineMath math="n" /> の系列 <InlineMath math="x^n" /> に対し、区間</p>
                <BlockMath math="J(x^n) = \bigl[\, F(x^n),\; F(x^n) + p(x^n) \bigr)" />
                <p>を考える。ここで <InlineMath math="\displaystyle F(x^n) = \sum_{y^n < x^n} p(y^n)" /> で、和は辞書式順序で <InlineMath math="x^n" /> より小さい系列についてとる。区間の中点 <InlineMath math="F(x^n) + p(x^n)/2" /> の 2 進展開の先頭の <InlineMath math="\ell(x^n) = \lceil -\log p(x^n) \rceil + 1" /> ビットを、<InlineMath math="x^n" /> の符号語とする符号を<b>算術符号（arithmetic code）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (系列 aba の算術符号)">
                <p><InlineMath math="p(a) = 3/4" />、<InlineMath math="p(b) = 1/4" />、順序 <InlineMath math="a < b" /> の情報源で、系列 <InlineMath math="aba" /> の区間を求める。最初の区間は <InlineMath math="[0, 1)" /> である。</p>
                <p className="mt-2">1 文字目 <InlineMath math="a" /> で、<InlineMath math="[0, 3/4)" /> に絞られる。2 文字目 <InlineMath math="b" /> で、この区間の上側 4 分の 1、すなわち <InlineMath math="[9/16, 3/4)" /> になる。3 文字目 <InlineMath math="a" /> で、この区間の下側 4 分の 3、すなわち次の区間になる。</p>
                <BlockMath math="J(aba) = \left[ \frac{9}{16}, \frac{45}{64} \right)" />
                <p>長さは <InlineMath math="9/64 = (3/4)(1/4)(3/4)" /> であり、確かに <InlineMath math="p(aba)" /> に等しい。中点は <InlineMath math="81/128 = 0.1010001_{(2)}" /> で、<InlineMath math="\ell = \lceil \log (64/9) \rceil + 1 = 3 + 1 = 4" /> なので、符号語は <InlineMath math="1010" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>Example 2.4-1 の系列 <InlineMath math="aba" /> に対する区間の絞り込み。最下段が符号語 <InlineMath math="1010" /> の定める区間 <InlineMath math="[5/8, 11/16)" /> で、<InlineMath math="J(aba)" /> に含まれる。</>}>
                <Fig2_4_1 />
            </Figure>

            <p className="leading-relaxed">Figure 2.4-1 の最下段の区間が、<InlineMath math="J(aba)" /> にすっぽり入っていることが、算術符号が語頭符号になる理由です。符号語が定める区間は、元の区間の内側にあり、異なる系列の元の区間は交わらないからです。そして、区間の長さが <InlineMath math="p(x^n)" /> なので、符号語の長さは、<InlineMath math="-\log p(x^n)" /> に 2 ビットを足した以下になります。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (算術符号の性質)">
                <p>算術符号は語頭符号であり、符号語の長さは <InlineMath math="\ell(x^n) < -\log p(x^n) + 2" /> を満たす。したがって、期待符号長 <InlineMath math="L_n" /> と 1 記号あたりの長さについて、次が成り立つ。</p>
                <BlockMath math="H(X) \le \frac{L_n}{n} < H(X) + \frac{2}{n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号語を <InlineMath math="w" />、その 2 進小数を <InlineMath math="0.w" /> とし、中点を <InlineMath math="m = F(x^n) + p(x^n)/2" /> とおく。<InlineMath math="w" /> は <InlineMath math="m" /> の先頭 <InlineMath math="\ell" /> ビットなので、<InlineMath math="0.w \le m < 0.w + 2^{-\ell}" /> である。<InlineMath math="\ell \ge -\log p(x^n) + 1" /> より、<InlineMath math="2^{-\ell} \le p(x^n)/2" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} 0.w &> m - 2^{-\ell} \ge F(x^n), \\ 0.w + 2^{-\ell} &\le m + 2^{-\ell} \le F(x^n) + p(x^n) \end{aligned}" />
                <p>すなわち、Lemma 2.2-1 の証明の区間 <InlineMath math="I(w) = [0.w, 0.w + 2^{-\ell})" /> は <InlineMath math="J(x^n)" /> に含まれる。異なる系列の <InlineMath math="J(x^n)" /> は互いに交わらないので、<InlineMath math="I(w)" /> も交わらず、符号語の間に語頭の関係はない。よって語頭符号である。</p>
                <p className="mt-2">長さは <InlineMath math="\ell < -\log p(x^n) + 2" /> であり、<InlineMath math="p(x^n)" /> で平均すると <InlineMath math="L_n < H(X^n) + 2 = n H(X) + 2" /> となる。下界は Theorem 2.2-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">符号語の長さの評価を、例で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-2 (符号語の長さの確認)">
                <p>Example 2.4-1 の系列 <InlineMath math="aba" /> では、<InlineMath math="-\log p(aba) = \log (64/9) \approx 2.83" /> で、符号語の長さ 4 は、上界 <InlineMath math="2.83 + 2 = 4.83" /> 未満である。同じ情報源の系列 <InlineMath math="bbb" /> は <InlineMath math="p = 1/64" /> なので、<InlineMath math="\ell = 6 + 1 = 7" />、系列 <InlineMath math="aaa" /> は <InlineMath math="p = 27/64" /> なので、<InlineMath math="\ell = \lceil 1.25 \rceil + 1 = 3" /> である。確率が大きい系列ほど、短い符号語になっている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍符号とレンペル＝ジフ符号</h2>

            <p className="leading-relaxed">ここまでの符号は、情報源の確率分布 <InlineMath math="p" /> を使って作りました。しかし、実際のデータ（文章、画像、プログラム）では、確率分布が前もってわかっていません。それでも、分布によらず、エントロピーに近い圧縮を達成する符号があれば便利です。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (普遍符号とレンペル＝ジフ符号)">
                <p>有限集合 <InlineMath math="\mathcal{X}" />（<InlineMath math="m = |\mathcal{X}| \ge 2" />）上の系列の符号 <InlineMath math="C_n : \mathcal{X}^n \to \{0, 1\}^*" /> の列が、<InlineMath math="\mathcal{X}" /> 上のどの独立同分布の情報源 <InlineMath math="p" /> に対しても、</p>
                <BlockMath math="\limsup_{n \to \infty} \frac{1}{n} E[\ell(X^n)] \le H(p)" />
                <p>を満たすとき、これを<b>普遍符号（universal code）</b>という。ここで <InlineMath math="\ell(x^n)" /> は符号語の長さで、符号は <InlineMath math="p" /> に依存しない。</p>
                <p>代表的な普遍符号が、<b>レンペル＝ジフ符号（Lempel–Ziv code、LZ78）</b>である。系列 <InlineMath math="x^n" /> を左から順に読み、すでに現れた語（<b>句</b>）のどれとも一致しない最短の部分を、新しい句として区切る。こうして <InlineMath math="x^n = y_1 y_2 \cdots y_c" /> と分ける。最後の句だけは、既出の句と一致してもよい。各句 <InlineMath math="y_j" /> は、既出の句 <InlineMath math="y_i" />（空の句 <InlineMath math="y_0" /> を含む）に、記号 <InlineMath math="s" /> を 1 つ付けたものなので、対 <InlineMath math="(i, s)" /> で表し、<InlineMath math="i" /> を <InlineMath math="\lceil \log c \rceil" /> ビット、<InlineMath math="s" /> を <InlineMath math="\lceil \log m \rceil" /> ビットで書く。句の数 <InlineMath math="c" /> を、先頭に <InlineMath math="O(\log n)" /> ビットで付ける。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (2 値の系列の分解)">
                <p><InlineMath math="x^{13} = 1011010100010" /> を分解する。1 は新しい句、0 も新しい句。次の 1 は既出なので、<InlineMath math="11" /> が新しい句。0 は既出で、<InlineMath math="01" /> が新しい句。続く <InlineMath math="0, 01" /> は既出で、<InlineMath math="010" /> が新しい句。<InlineMath math="0" /> は既出で、<InlineMath math="00" /> が新しい句。<InlineMath math="1" /> は既出で、<InlineMath math="10" /> が新しい句。したがって、次のとおりである。</p>
                <BlockMath math="1 \mid 0 \mid 11 \mid 01 \mid 010 \mid 00 \mid 10 \quad (c = 7)" />
                <p>対で表すと、<InlineMath math="(0,1), (0,0), (1,1), (2,1), (4,0), (2,0), (1,0)" /> である。索引を 3 ビット、記号を 1 ビットで書くと、<InlineMath math="7 \times 4 = 28" /> ビットとなり、<InlineMath math="n = 13" /> より長い。短い系列では、圧縮にならないが、長い系列では句が長くなり、効果が出る。</p>
            </ContentBox>

            <p className="leading-relaxed">LZ78 の性能を調べるために、まず、句の数 <InlineMath math="c" /> が <InlineMath math="n / \log n" /> のオーダーで抑えられることを示します。異なる句が <InlineMath math="c" /> 個あるとき、それらの長さの和が <InlineMath math="n" /> 以下であるためには、句の長さがあまり短くできないからです。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (句の数の評価)">
                <p><InlineMath math="m \ge 2" /> とする。<InlineMath math="m" /> 個の記号上の長さ <InlineMath math="n" /> の系列の LZ78 の句の数 <InlineMath math="c" /> は、<InlineMath math="n \ge m^4" /> のとき、次を満たす。</p>
                <BlockMath math="c \le \frac{9 \log m \cdot n}{\log n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最後の句を除く <InlineMath math="c' = c - 1" /> 個の句は互いに異なる。それらの長さの和は <InlineMath math="n" /> 以下である。長さ <InlineMath math="k" /> 以下の列の個数は、<InlineMath math="\displaystyle \sum_{l=1}^k m^l \le m^{k+1}" /> である。</p>
                <p className="mt-2"><InlineMath math="c' \le 4n/\log n" /> なら、<InlineMath math="c \le 4n/\log n + 1 \le 9 \log m \cdot n / \log n" /> である。そうでないとき、<InlineMath math="c' > 4n/\log n" /> で、<InlineMath math="c'/2 > 2n/\log n \ge \sqrt{n}" /> である（<InlineMath math="\log n \le 2\sqrt{n}" /> による）。<InlineMath math="k + 1 = \lfloor \log_m (c'/2) \rfloor" /> とおくと、<InlineMath math="m^{k+1} \le c'/2" /> なので、長さが <InlineMath math="k" /> 以下の句は高々 <InlineMath math="c'/2" /> 個で、残りの少なくとも <InlineMath math="c'/2" /> 個の句の長さは <InlineMath math="k + 1" /> 以上である。したがって、</p>
                <BlockMath math="n \ge \frac{c'}{2} \left\lfloor \log_m \frac{c'}{2} \right\rfloor \ge \frac{c'}{2} \cdot \frac{\log_m n}{4}" />
                <p>が成り立つ（<InlineMath math="\log_m (c'/2) \ge \frac{1}{2} \log_m n" /> から、床関数を取り去るときに 1 を引いても、<InlineMath math="n \ge m^4" /> なら <InlineMath math="\frac{1}{4} \log_m n" /> 以上である）。これを <InlineMath math="c'" /> について解くと、<InlineMath math="c' \le 8 n / \log_m n = 8 \log m \cdot n / \log n" /> を得る。<InlineMath math="c = c' + 1" /> に注意して、求める評価を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ、LZ78 の符号長が、系列の確率の対数 <InlineMath math="-\log p(x^n)" /> に、<InlineMath math="o(n)" /> の誤差で近づくことを示します。鍵は、同じ長さの異なる句の確率の和が 1 以下であることと、ギブスの不等式（の仲間である対数和不等式）です。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (LZ78 の符号長の評価)">
                <p><InlineMath math="\mathcal{X}" /> 上の任意の確率分布 <InlineMath math="p" /> と、任意の系列 <InlineMath math="x^n" /> に対して、<InlineMath math="\displaystyle p(x^n) = \prod_i p(x_i)" /> とすると、LZ78 の符号長は次を満たす。</p>
                <BlockMath math="\ell_{\mathrm{LZ}}(x^n) \le -\log p(x^n) + n \varepsilon_n" />
                <p>ここで <InlineMath math="\varepsilon_n \to 0" /> で、<InlineMath math="\varepsilon_n" /> は <InlineMath math="m" /> と <InlineMath math="n" /> だけで決まり、<InlineMath math="p" /> と <InlineMath math="x^n" /> によらない。したがって、LZ78 は、独立同分布の情報源に対する普遍符号である：<InlineMath math="\frac{1}{n} E[\ell_{\mathrm{LZ}}(X^n)] \le H(p) + \varepsilon_n" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>句を <InlineMath math="y_1, \ldots, y_c" /> とし、最初の <InlineMath math="c' = c - 1" /> 個（互いに異なる）の長さの和を <InlineMath math="n' \le n" />、長さ <InlineMath math="l" /> の句の個数を <InlineMath math="c_l" /> とする。<InlineMath math="\displaystyle \sum_l c_l = c'" />、<InlineMath math="\displaystyle \sum_l l\, c_l = n'" /> である。独立同分布なので、<InlineMath math="\displaystyle p(x^n) = \prod_{j=1}^c p(y_j)" /> であり、<InlineMath math="-\log p(y_c) \ge 0" /> から、次が成り立つ。</p>
                <BlockMath math="-\log p(x^n) \ge \sum_{j=1}^{c'} -\log p(y_j)" />
                <p>長さ <InlineMath math="l" /> の異なる句の確率の和は、長さ <InlineMath math="l" /> の列全体の確率の和 1 以下である。Lemma 1.2-1 を <InlineMath math="a_j = 1" />、<InlineMath math="b_j = p(y_j)" /> に使うと、次を得る。</p>
                <BlockMath math="\sum_{j:\, |y_j| = l} -\log p(y_j) \ge c_l \log \frac{c_l}{\sum_j p(y_j)} \ge c_l \log c_l" />
                <p>これを <InlineMath math="l" /> について足し、<InlineMath math="\pi_l = c_l/c'" /> が確率分布であることを使って、<InlineMath math="\displaystyle \sum_l c_l \log c_l = c' \log c' - c' H(\pi)" /> と書く。<InlineMath math="\pi" /> の平均は <InlineMath math="\mu = n'/c'" /> である。平均が <InlineMath math="\mu" /> の正の整数上の分布のエントロピーは、幾何分布 <InlineMath math="q_l = \frac{1}{\mu} (1 - \frac{1}{\mu})^{l-1}" /> との KL ダイバージェンスの非負性（Theorem 1.2-1）から、次のように押さえられる（<InlineMath math="\mu = 1" /> のときは <InlineMath math="H(\pi) = 0" />）。</p>
                <BlockMath math="\begin{aligned} H(\pi) &\le -\sum_l \pi_l \log q_l \\ &= \log \mu + (\mu - 1) \log \frac{\mu}{\mu - 1} \\ &\le \log \mu + \log e \end{aligned}" />
                <p>最後の不等号は、<InlineMath math="(\mu - 1) \ln (1 + \frac{1}{\mu - 1}) \le 1" /> による。以上をまとめると、次を得る。</p>
                <BlockMath math="c' \log c' \le -\log p(x^n) + c' \log \frac{n}{c'} + c' \log e" />
                <p>符号長は、<InlineMath math="\ell_{\mathrm{LZ}} \le c \log c + c (\log m + 2) + O(\log n)" /> であり、<InlineMath math="c \log c \le c' \log c' + \log e + \log c" /> である。これらを代入すると、次のようになる。</p>
                <BlockMath math="\ell_{\mathrm{LZ}} \le -\log p(x^n) + c' \log \frac{n}{c'} + c (\log e + \log m + 2) + O(\log n)" />
                <p>Lemma 2.4-1 より <InlineMath math="c = O(n/\log n)" /> であり、関数 <InlineMath math="t \mapsto t \log (n/t)" /> は <InlineMath math="t \le n/e" /> で増加するので、<InlineMath math="c' \log (n/c') = O(n \log\log n / \log n)" /> である。すべての余りの項を <InlineMath math="n \varepsilon_n" />（<InlineMath math="\varepsilon_n = O(\log\log n/\log n) \to 0" />）にまとめれば、求める不等式を得る。<InlineMath math="p(X^n)" /> で平均すれば、<InlineMath math="E[-\log p(X^n)] = n H(p)" /> から、最後の主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">符号長の評価式を、例で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-4 (評価式の確認)">
                <p>Example 2.4-3 の分解で、句の長さは <InlineMath math="1, 1, 2, 2, 3, 2, 2" /> である。長さ別の個数は <InlineMath math="c_1 = 2,\, c_2 = 4,\, c_3 = 1" /> で、<InlineMath math="\displaystyle \sum_l c_l \log c_l = 2 \cdot 1 + 4 \cdot 2 + 0 = 10" /> である。公平なコインの情報源（<InlineMath math="p(x^{13}) = 2^{-13}" />）では、<InlineMath math="-\log p(x^{13}) = 13" /> なので、証明の途中の不等式 <InlineMath math="\displaystyle -\log p(x^n) \ge \sum_l c_l \log c_l" /> は <InlineMath math="13 \ge 10" /> と確かに成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.4-2 の余りの項 <InlineMath math="\varepsilon_n" /> は、<InlineMath math="\log\log n/\log n" /> のオーダーで、ゆっくりとしか 0 に近づきません。そのため、実際には、非常に長い系列でないと、エントロピーに近づく様子は見えません。それでも、分布を知らずに圧縮できるという性質は、実用上たいへん重要です。</p>

            <ContentBox type="remark" title="定常な情報源への拡張と実用上の符号">
                <p>レンペル＝ジフ符号は、独立同分布に限らず、定常でエルゴード的な（長い時間平均が期待値に等しい）情報源のすべてに対して、エントロピー率に近づくことが、ジフとレンペルによって示されています。証明には、この節の議論の拡張と、エルゴード定理が使われます。実際に使われる圧縮のソフトウェア（gzip、ZIP、PNG など）は、LZ78 の兄弟にあたる LZ77 と、ハフマン符号の組み合わせです。算術符号も、JPEG2000 や動画の圧縮の標準に、使われています。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、データ圧縮の限界がエントロピーであることを、典型系列を使った固定長の符号化と、可変長の符号の両方から示し、その限界にほぼ達する符号を構成しました。次の章では、情報を、雑音のある通信路を通して送る問題に移ります。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>算術符号は、系列の確率に等しい長さの区間に系列を対応させ、符号語の長さは <InlineMath math="-\log p(x^n) + 2" /> 未満である。語頭符号で、1 記号あたり <InlineMath math="H(X) + 2/n" /> 未満になる（Theorem 2.4-1）。</li>
                    <li>普遍符号は、情報源の分布によらずにエントロピーに近づく符号である（Definition 2.4-2）。</li>
                    <li>LZ78 では、句の数が <InlineMath math="O(n/\log n)" /> で（Lemma 2.4-1）、符号長が <InlineMath math="-\log p(x^n) + o(n)" /> 以下になる（Theorem 2.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
