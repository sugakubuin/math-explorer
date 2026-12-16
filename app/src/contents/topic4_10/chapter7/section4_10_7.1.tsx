import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ClassificationOfClosedSurfaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2次元の閉多様体、すなわち閉曲面は、完全に分類されています。連結な閉曲面は、向き付け可能なものは、種数 <InlineMath math="g" /> の曲面 <InlineMath math="\Sigma_g" />、向き付け不可能なものは、<InlineMath math="k" /> 個の射影平面の連結和 <InlineMath math="N_k" /> に同相です。本節では、この分類定理を、モース理論を使って証明します。モース関数のハンドル分解から、曲面は、2つの円板と、いくつかの帯から組み立てられることがわかり、帯のつなぎ方を調べれば、標準形に到達します。最後に、向き付け不可能な曲面が、<InlineMath math="\mathbb{R}^3" /> に埋め込めないことも、交差数の議論で示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モース関数による分類</h2>

            <p className="leading-relaxed">まず、連結な閉曲面には、極小点が1つ、極大点が1つのモース関数が存在することを示します。</p>

            <ContentBox type="lemma" title="Lemma 7.1-1 (最小個数の極値をもつモース関数)">
                <p>連結な閉曲面 <InlineMath math="M" /> は、指数 <InlineMath math="0" /> の臨界点がちょうど1個、指数 <InlineMath math="2" /> の臨界点がちょうど1個のモース関数をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>Corollary 3.1-1 と Proposition 3.3-1 により、臨界値が相異なるモース関数 <InlineMath math="f" /> をとる。臨界点を、指数の小さい順に、値が増えるように並べ替えられる（ハンドルの並べ替え、Theorem 6.5-1 の手順 (1) と同じ）。このとき、<InlineMath math="c_0" /> 個の円板（0ハンドル）に、<InlineMath math="c_1" /> 個の帯（1ハンドル）が付き、最後に <InlineMath math="c_2" /> 個の円板（2ハンドル）が付く。</p>
                <p>0ハンドルと1ハンドルの部分 <InlineMath math="N" /> は、連結でなければならない（<InlineMath math="M" /> が連結で、2ハンドルを付けても連結成分は減らないから）。<InlineMath math="c_0 \ge 2" /> ならば、2つの異なる円板を結ぶ帯が存在する。円板 <InlineMath math="D_a" /> に、帯をその一方の端で接着し、他端を別の円板 <InlineMath math="D_b" /> に接着したものは、円板と微分同相なので、この円板と帯の組を、1つの0ハンドルに取り替えられる（ハンドルの打ち消し）。これにより、<InlineMath math="c_0, c_1" /> がともに1減る。これを繰り返して、<InlineMath math="c_0 = 1" /> にする。<InlineMath math="-f" /> に同じ議論を適用して、<InlineMath math="c_2 = 1" /> にする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な曲面で、この形を確かめます。</p>

            <ContentBox type="example" title="Example 7.1-1 (トーラスと射影平面)">
                <p>トーラスの高さ関数（Example 3.2-4）は、<InlineMath math="c = (1, 2, 1)" /> で、すでにこの形である。射影平面のモース関数（Example 3.1-3）は、<InlineMath math="c = (1, 1, 1)" /> で、同じ形である。</p>
            </ContentBox>

            <p className="leading-relaxed">Lemma 7.1-1 から、曲面は、2つの円板 <InlineMath math="D_0, D_2" /> と、<InlineMath math="k" /> 本の帯から組み立てられます。帯のつなぎ方を、多角形の辺の貼り合わせとして表します。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (多角形による表示)">
                <p>連結な閉曲面 <InlineMath math="M" /> は、Lemma 7.1-1 のモース関数に対し、次の形に表される。<InlineMath math="k = c_1" /> として、<InlineMath math="M" /> は、<InlineMath math="2k" /> 角形（<InlineMath math="k = 0" /> のときは円板 <InlineMath math="D^2" />）の辺を、ちょうど2本ずつ組にして、向きも込めて貼り合わせた商空間と同相である。さらに、<InlineMath math="\chi(M) = 2 - k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>0ハンドル <InlineMath math="D_0" /> と、<InlineMath math="k" /> 本の1ハンドルの和 <InlineMath math="N" /> は、境界をもつコンパクトな曲面で、<InlineMath math="N" /> に <InlineMath math="D_2" />（唯一の2ハンドル）を貼って <InlineMath math="M" /> ができる。したがって、<InlineMath math="\partial N = \partial D_2" /> は円周である。<InlineMath math="N" /> は、<InlineMath math="D_0" />（1点につぶせる）と、<InlineMath math="k" /> 本の帯からなるので、<InlineMath math="k" /> 個の円周の一点和にホモトピー同値で、円板 <InlineMath math="D_2" /> の境界の円周が、<InlineMath math="N" /> の境界を1周する。帯 <InlineMath math="B_j" /> の2つの側縁は、<InlineMath math="\partial N" /> の2本の辺として現れるので、<InlineMath math="\partial N" /> は、<InlineMath math="2k" /> 本の辺（各帯につき2本）に分かれる。<InlineMath math="D_2" /> を <InlineMath math="2k" /> 角形とみなすと、<InlineMath math="M" /> は、同じ帯の2つの辺を同一視して得られる。</p>
                <p>オイラー標数は、Corollary 3.4-1 (3) より <InlineMath math="1 - k + 1 = 2 - k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">多角形の表示を、具体的に書いておきます。</p>

            <ContentBox type="example" title="Example 7.1-2 (トーラスと射影平面の多角形)">
                <p>トーラスは、正方形（<InlineMath math="k = 2" />）の辺を、<InlineMath math="a b a^{-1} b^{-1}" /> の順に貼り合わせたものである。射影平面は、2角形（<InlineMath math="k = 1" />）の辺を、<InlineMath math="a a" /> の順に貼り合わせたものである。球面は、2角形の辺を <InlineMath math="a a^{-1}" /> の順に貼り合わせたものである。</p>
            </ContentBox>

            <p className="leading-relaxed">辺の貼り合わせの語を、切って貼る操作で、標準形に変形します。</p>

            <ContentBox type="lemma" title="Lemma 7.1-2 (語の標準形)">
                <p>各文字がちょうど2回現れる語 <InlineMath math="w" />（文字は、指数 <InlineMath math="\pm 1" /> をもつ）が定める閉曲面は、次の語のいずれかが定める閉曲面と同相である。</p>
                <p>(1) <InlineMath math="a a^{-1}" />（球面）</p>
                <p>(2) <InlineMath math="a_1 b_1 a_1^{-1} b_1^{-1} \cdots a_g b_g a_g^{-1} b_g^{-1}" />（<InlineMath math="g \ge 1" />）</p>
                <p>(3) <InlineMath math="a_1 a_1 \cdots a_k a_k" />（<InlineMath math="k \ge 1" />）</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>多角形を切って貼る操作で、語を変形する。(i) 隣り合う <InlineMath math="a a^{-1}" /> は、その2辺を折り畳んで消せる（語が <InlineMath math="a a^{-1}" /> のみのときを除く）。(ii) 向きをそろえる操作で、<InlineMath math="a" /> と <InlineMath math="a" />（同じ向き）の対と、<InlineMath math="a" /> と <InlineMath math="a^{-1}" /> の対を区別する。(iii) すべての頂点が、1点に同一視されるようにできる。(iv) 同じ向きの対 <InlineMath math="a \cdots a" /> を、切って貼って <InlineMath math="a a" /> の形にまとめる。(v) 向きが逆の対 <InlineMath math="a \cdots a^{-1}" /> が、別の対と交差（<InlineMath math="a \cdots b \cdots a^{-1} \cdots b^{-1}" /> の形）しているとき、これを <InlineMath math="a b a^{-1} b^{-1}" /> にまとめる。(vi) 交差のない逆向きの対は、(i) と (iii) で消える。(vii) <InlineMath math="a b a^{-1} b^{-1}" /> の組と、<InlineMath math="c c" /> の組が混ざる場合は、<InlineMath math="a b a^{-1} b^{-1} c c \sim d d e e c c" /> の変形で、すべて <InlineMath math="a a" /> の形にそろえる。これらの手順は有限回で終わる。詳細は、曲面の位相の標準的な教科書を参照されたい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上を合わせて、閉曲面の分類定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (閉曲面の分類定理)">
                <p>連結な閉曲面は、次のいずれか1つだけと同相である。</p>
                <p>(1) 向き付け可能：<InlineMath math="\Sigma_g" />（<InlineMath math="g \ge 0" />、<InlineMath math="\Sigma_0 = S^2" />）</p>
                <p>(2) 向き付け不可能：<InlineMath math="N_k" />（<InlineMath math="k \ge 1" />）</p>
                <p>ここで、<InlineMath math="\Sigma_g" /> は <InlineMath math="g" /> 個のトーラスの連結和、<InlineMath math="N_k" /> は <InlineMath math="k" /> 個の射影平面の連結和である（3-13 位相幾何学 の Definition 5.3-2 の標準的な閉曲面）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 7.1-1 と Proposition 7.1-1 により、<InlineMath math="M" /> は、各文字がちょうど2回現れる語が定める商空間である。Lemma 7.1-2 により、語を、(1)–(3) のいずれかに変形できる。(1) は球面 <InlineMath math="\Sigma_0" />、(2) は、<InlineMath math="g" /> 個のトーラスの連結和 <InlineMath math="\Sigma_g" />、(3) は、<InlineMath math="k" /> 個の射影平面の連結和 <InlineMath math="N_k" /> を表す（各 <InlineMath math="a b a^{-1} b^{-1}" /> の部分がトーラス、各 <InlineMath math="cc" /> の部分が射影平面に対応する）。</p>
                <p>これらが互いに同相でないことは、ホモロジーによる。4-9 代数的トポロジー の Proposition 5.4-2 により、<InlineMath math="H_1(\Sigma_g) \cong \mathbb{Z}^{2g}" />、<InlineMath math="H_1(N_k) \cong \mathbb{Z}^{k-1} \oplus \mathbb{Z}/2" /> で、<InlineMath math="\Sigma_g" /> は <InlineMath math="H_2 = \mathbb{Z}" />（向き付け可能）、<InlineMath math="N_k" /> は <InlineMath math="H_2 = 0" />（向き付け不可能）である（4-9 代数的トポロジー の Theorem 7.1-1）。したがって、これらは、すべて互いに異なる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分類の使い方を、具体例で見ます。</p>

            <ContentBox type="example" title="Example 7.1-3 (オイラー標数による見分け)">
                <p>オイラー標数は、<InlineMath math="\chi(\Sigma_g) = 2 - 2g" />、<InlineMath math="\chi(N_k) = 2 - k" /> である（Proposition 7.1-1 で、<InlineMath math="\Sigma_g" /> の帯の本数は <InlineMath math="2g" />、<InlineMath math="N_k" /> の帯の本数は <InlineMath math="k" /> である）。したがって、向き付け可能かどうかと <InlineMath math="\chi" /> がわかれば、閉曲面は決まる。たとえば、<InlineMath math="\chi = -2" /> の向き付け可能な閉曲面は <InlineMath math="\Sigma_2" />、向き付け不可能な閉曲面は <InlineMath math="N_4" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3次元空間への埋め込み</h2>

            <p className="leading-relaxed">向き付け可能な閉曲面 <InlineMath math="\Sigma_g" /> は、<InlineMath math="g" /> 個の穴のある浮き輪の形で、<InlineMath math="\mathbb{R}^3" /> に埋め込めます（Example 3.5-2）。一方、向き付け不可能な閉曲面は、<InlineMath math="\mathbb{R}^3" /> に埋め込めません。これを、法2の交差数で示します。</p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (向き付け不可能な曲面は R^3 に埋め込めない)">
                <p><InlineMath math="M \subset \mathbb{R}^3" /> が、連結な閉曲面（埋め込まれた2次元の閉部分多様体）ならば、<InlineMath math="M" /> は向き付け可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> が向き付け不可能と仮定する。<InlineMath math="M" /> の法束 <InlineMath math="\nu" /> は直線束で、Lemma 2.3-1 より、<InlineMath math="TM \oplus \nu \cong M \times \mathbb{R}^3" /> である。<InlineMath math="\mathbb{R}^3" /> の向きを固定すると、<InlineMath math="\nu" /> が向き付け可能ならば、<InlineMath math="TM" /> も向き付け可能になる。したがって、<InlineMath math="\nu" /> は向き付け不可能で、<InlineMath math="M" /> 内に閉曲線 <InlineMath math="\gamma : [0, 1] \to M" /> で、<InlineMath math="\gamma" /> に沿った連続な単位法ベクトル場 <InlineMath math="n(t)" /> で、<InlineMath math="n(1) = -n(0)" /> となるものが存在する。</p>
                <p>小さな <InlineMath math="\delta > 0" /> に対し、<InlineMath math="\alpha(t) = \gamma(t) + \delta n(t)" />（<InlineMath math="t \in [0, 1]" />）とおく。<InlineMath math="\delta" /> が十分小さければ、<InlineMath math="\alpha" /> は <InlineMath math="M" /> と交わらない（管状近傍、Theorem 2.3-1）。<InlineMath math="\alpha(0) = \gamma(0) + \delta n(0)" /> と <InlineMath math="\alpha(1) = \gamma(0) - \delta n(0)" /> を、<InlineMath math="n(0)" /> 方向の線分 <InlineMath math="\sigma" /> で結ぶ。<InlineMath math="\sigma" /> は <InlineMath math="M" /> と <InlineMath math="\gamma(0)" /> でだけ、横断的に交わる。したがって、閉曲線 <InlineMath math="C = \alpha \cup \sigma" /> は、<InlineMath math="M" /> とちょうど1点で横断的に交わる。</p>
                <p>一方、<InlineMath math="\mathbb{R}^3" /> は可縮なので、<InlineMath math="C" /> は、円板からの滑らかな写像 <InlineMath math="F : D^2 \to \mathbb{R}^3" />（<InlineMath math="F|_{\partial D^2} = C" />）に拡張される。<InlineMath math="C \pitchfork M" /> なので、Lemma 4.1-1 により、<InlineMath math="F" /> を、境界の近傍を保って <InlineMath math="M" /> に横断的にできる。すると <InlineMath math="S = F^{-1}(M)" /> は、<InlineMath math="D^2" /> のコンパクトな1次元部分多様体で、<InlineMath math="\partial S = S \cap \partial D^2 = C^{-1}(M)" /> である。Theorem 4.1-1 により、<InlineMath math="\partial S" /> の点の個数は偶数であるが、これは1である。矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、具体的な曲面に適用します。</p>

            <ContentBox type="example" title="Example 7.1-4 (射影平面とクラインの壺)">
                <p>射影平面 <InlineMath math="N_1 = \mathbb{R}P^2" /> とクラインの壺 <InlineMath math="N_2" /> は、向き付け不可能なので、<InlineMath math="\mathbb{R}^3" /> に埋め込めない（Theorem 7.1-2）。しかし、<InlineMath math="\mathbb{R}^4" /> には埋め込める（Example 2.2-3、Example 2.2-4）。<InlineMath math="\mathbb{R}^3" /> へは、自己交差をもつはめ込みとして実現される（ボーイ曲面、クラインの壺）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、曲面の分類の意味を確認します。</p>

            <ContentBox type="remark" title="曲面の分類の意味と一般化">
                <p>閉曲面の分類は、位相幾何学の最初の完全な分類定理で、2次元の多様体が、向き付け可能性とオイラー標数という、2つの不変量だけで決まることを示します。モース理論による証明は、ハンドルの組み合わせ論から、位相を読み取る典型例です。Lemma 7.1-1 と Lemma 7.1-2 の証明は概略です。境界をもつ曲面や、非コンパクトな曲面も、同様に分類できます。3次元以上では、このような単純な分類は成り立たず、次節以降で見るように、次元ごとに状況がまったく異なります。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連結な閉曲面は、極小点1つ、極大点1つのモース関数をもつ。したがって、<InlineMath math="2k" /> 角形の辺を貼り合わせたものになり、<InlineMath math="\chi = 2 - k" /> である。</li>
                    <li>分類定理：連結な閉曲面は、<InlineMath math="\Sigma_g" />（<InlineMath math="g \ge 0" />）か <InlineMath math="N_k" />（<InlineMath math="k \ge 1" />）のどれか1つに同相で、これらはホモロジーで区別される。</li>
                    <li>向き付け不可能な閉曲面は、<InlineMath math="\mathbb{R}^3" /> に埋め込めない（法2の交差数の議論）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
